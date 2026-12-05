/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/KotlinBottools",
  "issue": 28,
  "slug": "28-residual-report-and-cleanup",
  "folder": "docs/plans/1-bottools-consolidation/2-phase-0-history-rewrite/28-residual-report-and-cleanup",
  "kind": "issue",
  "title": "Residual report and cleanup",
  "issueTitle": "Phase 0 · 8 — Residual-exposure report and workspace cleanup",
  "function": "No single record yet says what GitHub still serves of the six old histories: each rewrite unit left its repositories' report rows, in counts, in the data folder, and the phase's follow-ups are spread across the units' consequences. The workspace still holds the backup mirrors, which contain everything the rewrite removed. This unit compiles the report rows into one table and posts it on #2, with what the exit tests proved and what they cannot prove; confirms each follow-up and records it in the consequences; re-verifies the data folder against its checksum lists and copies both tool folders and the stage runner into it; then deletes the workspace, confirming its deletion, and confirms the old private repository clone's recorded path absent. Unit 8 of #2, the last, with no version moved: its one write to GitHub is the report comment, and its landing closes #2.",
  "status": "built",
  "sized": "2026-11-16T20:48:25Z",
  "parent": {
    "issue": 2,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": "docs/issue-28-residual-exposure-report-workspace-cleanup",
  "baseline": {
    "ref": "main",
    "sha": "053288047b6410bf22fca990cafc17d55051bf6d",
    "date": "2026-11-16"
  },
  "asBuilt": {
    "sha": "3625163c1a1177afca20488e421a5f44778724e0",
    "merge": "3625163c1a1177afca20488e421a5f44778724e0",
    "pr": 49,
    "date": "2026-11-17",
    "at": "2026-11-17T01:13:11Z"
  },
  "systems": [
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
      "slug": "cleanup",
      "name": "Cleanup",
      "slot": 0,
      "top": "Internal Tooling",
      "status": "planned",
      "board": null,
      "plain": true
    }
  ],
  "wip": {
    "step": "landed",
    "since": "2026-11-17T01:13:11Z",
    "updated": "2026-11-17T01:13:11Z",
    "detail": "Landed in PR #49.",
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
        "id": "S0",
        "name": "Readiness",
        "state": "done",
        "rows": [
          "old-clone-path"
        ],
        "brief": "The record folder and the unit's scripts are saved, the tools are at their pins, the inputs, GitHub and the old clone's recorded path are read, and the grant is read.",
        "kind": "check",
        "steps": [
          {
            "id": "S0.unit",
            "name": "The record folder and the unit's data file",
            "state": "done",
            "finished": "2026-11-16T22:39:11Z"
          },
          {
            "id": "S0.save",
            "name": "The scripts saved and pinned",
            "state": "done",
            "finished": "2026-11-16T22:39:45Z"
          },
          {
            "id": "S0.selftest",
            "name": "The scripts tried in a sandbox",
            "state": "done",
            "finished": "2026-11-16T23:23:47Z"
          },
          {
            "id": "S0.tools",
            "name": "The tools at their pins",
            "state": "done",
            "finished": "2026-11-16T23:24:02Z"
          },
          {
            "id": "S0.quick",
            "name": "The quick gate",
            "state": "done",
            "finished": "2026-11-16T23:24:20Z"
          },
          {
            "id": "S0.pins",
            "name": "The tool versions",
            "state": "done",
            "finished": "2026-11-16T23:24:28Z"
          },
          {
            "id": "S0.inputs",
            "name": "The inputs present",
            "state": "done",
            "finished": "2026-11-16T23:24:36Z"
          },
          {
            "id": "S0.github",
            "name": "GitHub read",
            "state": "done",
            "finished": "2026-11-16T23:24:45Z"
          },
          {
            "id": "S0.clone",
            "name": "The old clone's recorded path",
            "state": "done",
            "finished": "2026-11-16T23:24:52Z"
          },
          {
            "id": "S0.grant",
            "name": "The grant read",
            "state": "done",
            "finished": "2026-11-16T23:24:58Z"
          }
        ],
        "ref": "plan.md#s0--readiness",
        "started": "2026-11-16T22:37:16Z",
        "finished": "2026-11-16T23:25:19Z",
        "report": "Readiness passed. The unit's 26 scripts and data files were saved again at their corrected pins, and the four sandbox scripts passed all their cases (17, 24, 22 and 16). Every reused tool holds its pin (96 checks), the quick gate passed its 63 deterministic checks, and the tool versions, the inputs, the GitHub reads and the old private repository clone's recorded path (absent) are as expected. The section for the closing of #2 is not given yet, so as things stand #2 is closed by hand after the landing.",
        "result": "passed"
      },
      {
        "id": "S1",
        "name": "Data folder re-verified",
        "state": "done",
        "rows": [
          "data-reverify"
        ],
        "brief": "Every checksum list of the data folder verifies from its base, the data copies equal their blob ids, and the files under no list are counted and listed.",
        "kind": "check",
        "steps": [
          {
            "id": "S1.lists",
            "name": "The 47 checksum lists",
            "state": "done",
            "finished": "2026-11-16T23:25:36Z"
          },
          {
            "id": "S1.copy",
            "name": "The data copies against their blob ids",
            "state": "done",
            "finished": "2026-11-16T23:25:47Z"
          },
          {
            "id": "S1.census",
            "name": "The files under no list",
            "state": "done",
            "finished": "2026-11-16T23:25:54Z"
          }
        ],
        "ref": "plan.md#s1--the-data-folder-re-verified",
        "started": "2026-11-16T23:25:19Z",
        "finished": "2026-11-16T23:26:02Z",
        "report": "The data folder verified. All 47 checksum lists equal their line counts and verify from their bases, the swap log's list by its rule; the 91 files of the three data copies equal their recorded blob ids with 0 mismatches; the census equals the plan's table (964 files, 620 under a list, 344 under none), and the 344 files under no list now have a list of their own, which verifies.",
        "result": "passed"
      },
      {
        "id": "S2",
        "name": "Follow-ups read",
        "state": "done",
        "rows": [
          "follow-ups"
        ],
        "brief": "Each follow-up of the phase is read on GitHub and in the records, and its state is recorded.",
        "kind": "check",
        "steps": [
          {
            "id": "S2.read",
            "name": "The follow-ups read",
            "state": "done",
            "finished": "2026-11-16T23:26:25Z"
          }
        ],
        "ref": "plan.md#s2--the-follow-ups-read",
        "started": "2026-11-16T23:26:02Z",
        "finished": "2026-11-16T23:26:36Z",
        "report": "Every follow-up of the phase read as expected, 34 reads with no differing value: the rehearsal and legacy repositories private and archived, no deferred deletion, no token-rule gap, KotlinBottools' one settled default-rule finding, 0 machine-local paths in the public texts, the planning branch's traces (16, 1 and 1), #47 open, one sub-issue of #2 open, the CI files present without the cache ignore pattern, and the pull-request refs of GKB2 (1) and BotTools (2).",
        "result": "passed"
      },
      {
        "id": "S3",
        "name": "Tools copied",
        "state": "done",
        "rows": [
          "tools-copy"
        ],
        "brief": "The workspace tools are copied byte for byte into the data folder and verified against a list, the four pin lists and the runner's pin.",
        "kind": "work",
        "steps": [
          {
            "id": "S3.list",
            "name": "The list over the source",
            "state": "done",
            "finished": "2026-11-16T23:26:52Z"
          },
          {
            "id": "S3.copy",
            "name": "The copy",
            "state": "done",
            "finished": "2026-11-16T23:27:00Z"
          },
          {
            "id": "S3.verify",
            "name": "The three proofs",
            "state": "done",
            "finished": "2026-11-16T23:27:14Z"
          },
          {
            "id": "S3.census",
            "name": "The copy's census",
            "state": "done",
            "finished": "2026-11-16T23:27:26Z"
          }
        ],
        "ref": "plan.md#s3--the-tools-copied",
        "started": "2026-11-16T23:26:36Z",
        "finished": "2026-11-16T23:27:33Z",
        "report": "The workspace tools are copied into the data folder: 139 files in 11 folders, listed before the copy. The copy equals that list with no file missing or extra, every row of the four pin lists (24, 22, 21 and 21, 88 in all) matches the copied file, and the stage runner holds its pin in both places. The copy's census is recorded by name and kind."
      },
      {
        "id": "S4",
        "name": "Checks moved",
        "state": "done",
        "rows": [
          "tools-copy"
        ],
        "brief": "The commit sets the checks read from the backups are proved equal to the commit maps, and the document checks run from the copy agree with the originals over the same documents.",
        "kind": "check",
        "steps": [
          {
            "id": "S4.sources",
            "name": "The id-source proof",
            "state": "done",
            "finished": "2026-11-16T23:27:47Z"
          },
          {
            "id": "S4.routes",
            "name": "Both routes over the same documents",
            "state": "done",
            "finished": "2026-11-16T23:28:07Z"
          }
        ],
        "ref": "plan.md#s4--the-checks-moved",
        "started": "2026-11-16T23:27:33Z",
        "finished": "2026-11-16T23:28:19Z",
        "report": "The document checks are moved off the workspace. For each of the six repositories the commit map's old column equals the untouched backup's commit set with no differing line (87, 32, 11, 16, 11 and 2 ids), and the manifests hold their recorded sizes. Both routes, the originals and the checks run from the tools copy, pass all four arms over the same pending documents, and their id, path and gate outputs are equal byte for byte. The workspace's deletion waits for its allow line, which the owner has not placed yet.",
        "result": "passed"
      },
      {
        "id": "S5",
        "name": "Workspace deleted",
        "state": "done",
        "rows": [
          "workspace-deletion"
        ],
        "brief": "The workspace is renamed beside itself, removed and confirmed absent, behind guards.",
        "kind": "work",
        "steps": [
          {
            "id": "S5.guards",
            "name": "The deletion's guards",
            "steps": [
              {
                "id": "S5.guards.markers",
                "name": "This run's markers",
                "state": "done",
                "finished": "2026-11-16T23:37:37Z"
              },
              {
                "id": "S5.guards.census",
                "name": "The workspace's census recorded",
                "state": "done",
                "finished": "2026-11-16T23:37:37Z"
              },
              {
                "id": "S5.guards.copy",
                "name": "The tools copy read against the source again",
                "state": "done",
                "finished": "2026-11-16T23:37:37Z"
              }
            ],
            "state": "done",
            "finished": "2026-11-16T23:37:37Z"
          },
          {
            "id": "S5.rename",
            "name": "The rename and its lock probe",
            "state": "done",
            "finished": "2026-11-16T23:37:51Z"
          },
          {
            "id": "S5.remove",
            "name": "The renamed folder removed",
            "state": "done",
            "finished": "2026-11-16T23:46:42Z"
          },
          {
            "id": "S5.leftover",
            "name": "A leftover removed once more, only when one remains"
          },
          {
            "id": "S5.gone",
            "name": "Both paths confirmed absent",
            "state": "done",
            "finished": "2026-11-16T23:46:44Z"
          }
        ],
        "ref": "plan.md#s5--the-workspace-deleted",
        "started": "2026-11-16T23:28:19Z",
        "finished": "2026-11-16T23:46:44Z",
        "report": "The workspace is deleted: the guards passed (10234 files, 5966 folders, 791 MB, every source file equal to its copy), it was moved aside on the first try, removed with nothing left over, and both paths read absent with the data folder and the checkout as before. No deviation."
      },
      {
        "id": "S6",
        "name": "Report posted",
        "state": "done",
        "rows": [
          "report-table"
        ],
        "brief": "The report's body is built from the plan's text and the records, checked, posted on #2 by request and read back.",
        "kind": "work",
        "steps": [
          {
            "id": "S6.sources",
            "name": "The row lines proved",
            "state": "done",
            "finished": "2026-11-16T23:47:23Z"
          },
          {
            "id": "S6.fill",
            "name": "The body built",
            "state": "done",
            "finished": "2026-11-16T23:47:29Z"
          },
          {
            "id": "S6.checks",
            "name": "The body checked",
            "state": "done",
            "finished": "2026-11-16T23:47:40Z"
          },
          {
            "id": "S6.request",
            "name": "The request built and handed off",
            "state": "done",
            "finished": "2026-11-16T23:47:47Z"
          },
          {
            "id": "S6.send",
            "name": "The request sent",
            "state": "done",
            "finished": "2026-11-16T23:49:00Z"
          },
          {
            "id": "S6.reply",
            "name": "The reply stored",
            "state": "done",
            "finished": "2026-11-16T23:49:53Z"
          },
          {
            "id": "S6.readback",
            "name": "The comment read back",
            "state": "done",
            "finished": "2026-11-16T23:50:00Z"
          }
        ],
        "ref": "plan.md#s6--the-report-posted",
        "started": "2026-11-16T23:46:44Z",
        "finished": "2026-11-16T23:50:06Z",
        "report": "The residual-exposure report is posted on #2 as one comment. Its body was built from the plan's text with the 12 counts of this unit's own steps filled in (17,602 bytes, 148 lines), after every source line it draws on was found in its record. It passed the four document checks, the vocabulary scan and the shape checks before it was sent once. Read back from GitHub, it is the only comment with the report's title, it is the newest on #2, and its text equals the body."
      },
      {
        "id": "S7",
        "name": "Close-out",
        "state": "done",
        "rows": [
          "old-clone-path",
          "data-reverify"
        ],
        "brief": "The old clone's path, the package and every remaining list are read, and the unit's outputs and records hold nothing sensitive and are listed.",
        "kind": "check",
        "steps": [
          {
            "id": "S7.clone",
            "name": "The old clone's recorded path",
            "state": "done",
            "finished": "2026-11-16T23:50:17Z"
          },
          {
            "id": "S7.package",
            "name": "The package",
            "state": "done",
            "finished": "2026-11-16T23:50:24Z"
          },
          {
            "id": "S7.lists",
            "name": "The lists again",
            "state": "done",
            "finished": "2026-11-16T23:50:34Z"
          },
          {
            "id": "S7.outputs",
            "name": "The output rule",
            "state": "done",
            "finished": "2026-11-16T23:50:43Z"
          },
          {
            "id": "S7.sums",
            "name": "The unit's checksum list",
            "state": "done",
            "finished": "2026-11-16T23:50:50Z"
          }
        ],
        "ref": "plan.md#s7--close-out",
        "started": "2026-11-16T23:50:06Z",
        "finished": "2026-11-16T23:50:59Z",
        "report": "Close-out passed. The old private repository clone's recorded path is still absent and the fresh clone stands; git-filter-repo prints its recorded version and its module holds its recorded sha256. 40 of the 47 checksum lists verify again, the 7 backup lists skipped because their subject is deleted, and the list over the 344 formerly unlisted files verifies. The step outputs, the body, the stored reply, the request file and the records hold no drive-letter path and no 40-digit id (0 STOP lines, 1 RECORD line). The unit's own records are under a checksum list of 141 files, which verifies.",
        "result": "passed"
      }
    ],
    "remediation": {
      "pass": 2,
      "route": "on-the-spot",
      "steps": [
        {
          "name": "Untested stops and failed-read gaps named in full",
          "state": "done",
          "finished": "2026-11-17T00:50:00Z",
          "report": "The wording fixes are made: every stop no sandbox case makes fail is named script by script, four scripts' failed-read gaps are recorded, the test-set rule treats the local platform as the scripts' runtime, one more output label is a deviation, the phase notes say what follows the landing, and the closing's allow line is recorded as not known to be placed."
        },
        {
          "name": "Test-set rule stated for the local platform",
          "state": "done",
          "finished": "2026-11-17T00:50:00Z",
          "report": "The wording fixes are made: every stop no sandbox case makes fail is named script by script, four scripts' failed-read gaps are recorded, the test-set rule treats the local platform as the scripts' runtime, one more output label is a deviation, the phase notes say what follows the landing, and the closing's allow line is recorded as not known to be placed."
        },
        {
          "name": "Output-label deviation and phase notes worded",
          "state": "done",
          "finished": "2026-11-17T00:50:00Z",
          "report": "The wording fixes are made: every stop no sandbox case makes fail is named script by script, four scripts' failed-read gaps are recorded, the test-set rule treats the local platform as the scripts' runtime, one more output label is a deviation, the phase notes say what follows the landing, and the closing's allow line is recorded as not known to be placed."
        }
      ]
    },
    "open": [
      {
        "text": "The sandbox tries of the census, the tools copy and the final list fail on 6 cases; the scripts are to be corrected in the plan with new pins before the unit goes on.",
        "raised": "halted",
        "shownOpen": "2026-11-16T22:43:24Z",
        "resolved": "2026-11-16T23:23:41Z"
      }
    ],
    "event": {
      "name": "landed",
      "at": "2026-11-17T01:13:11Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-11-16T20:48:25Z",
          "endedBy": "sized",
          "to": "plan"
        }
      ],
      "plan": [
        {
          "since": "2026-11-16T20:48:25Z",
          "ended": "2026-11-16T22:32:16Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "plan-stage",
            "at": "2026-11-16T22:31:13Z"
          },
          "detail": "The consequences record the report on #2 and its closing, the workspace's deletion with everything it removes, the data folder's additions, and every follow-up of the phase with who carries it out.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-11-16T20:48:25Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "done",
                "started": "2026-11-16T20:48:25Z",
                "finished": "2026-11-16T21:26:30Z",
                "report": "The re-validation found every input of the cleanup in place, the six report rows, the records, the tool folders at their pins and the old clone's path absent, with one record appended to the swap log after its checksum list and document checks that need the workspace's backups."
              },
              {
                "id": "write",
                "state": "done",
                "started": "2026-11-16T21:26:30Z",
                "finished": "2026-11-16T22:15:02Z",
                "report": "The draft holds the cleanup in eight stages, from readiness through the data folder's re-verification, the tools copy, the moved document checks and the workspace's deletion to the posted report and the close-out, with the report's full text, 26 pinned files and the closing of #2 after the landing."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-11-16T22:15:02Z",
                "finished": "2026-11-16T22:28:45Z",
                "report": "The check accepted the plan after correcting it in place: the id check names the five legacy repositories with a separate check of KotlinBottools' ids over the hand-written documents, the request step prints no path, the deletion's allow line names every command it covers, and six pinned files were pinned again.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-11-16T22:28:45Z",
                "finished": "2026-11-16T22:31:13Z",
                "report": "The consequences record the report on #2 and its closing, the workspace's deletion with everything it removes, the data folder's additions, and every follow-up of the phase with who carries it out."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-11-16T22:31:13Z",
                "finished": "2026-11-16T22:32:16Z",
                "report": "The plan is accepted: eight stages that prove the data folder, copy the tools and move the checks before the workspace is deleted, then post the report on #2 and close #2 after the landing."
              }
            ]
          }
        }
      ],
      "branch": [
        {
          "since": "2026-11-16T22:32:16Z",
          "ended": "2026-11-16T22:37:16Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-11-16T22:32:16Z"
          },
          "detail": "The plan is accepted: eight stages that prove the data folder, copy the tools and move the checks before the workspace is deleted, then post the report on #2 and close #2 after the landing.",
          "branch": "docs/issue-28-residual-exposure-report-workspace-cleanup"
        }
      ],
      "implementation": [
        {
          "since": "2026-11-16T22:37:16Z",
          "ended": "2026-11-16T22:43:24Z",
          "endedBy": "halted",
          "to": "implementation",
          "event": {
            "name": "step-complete",
            "at": "2026-11-16T22:39:45Z"
          },
          "detail": "Branch `docs/issue-28-residual-exposure-report-workspace-cleanup` cut; implementation starts at S0: Readiness.",
          "stages": [
            {
              "id": "S0",
              "name": "Readiness",
              "state": "current",
              "rows": [
                "old-clone-path"
              ],
              "kind": "check",
              "steps": [
                {
                  "id": "S0.unit",
                  "name": "The record folder and the unit's data file",
                  "state": "done",
                  "finished": "2026-11-16T22:39:11Z"
                },
                {
                  "id": "S0.save",
                  "name": "The scripts saved and pinned",
                  "state": "done",
                  "finished": "2026-11-16T22:39:45Z"
                },
                {
                  "id": "S0.selftest",
                  "name": "The scripts tried in a sandbox"
                },
                {
                  "id": "S0.tools",
                  "name": "The tools at their pins"
                },
                {
                  "id": "S0.quick",
                  "name": "The quick gate"
                },
                {
                  "id": "S0.pins",
                  "name": "The tool versions"
                },
                {
                  "id": "S0.inputs",
                  "name": "The inputs present"
                },
                {
                  "id": "S0.github",
                  "name": "GitHub read"
                },
                {
                  "id": "S0.clone",
                  "name": "The old clone's recorded path"
                },
                {
                  "id": "S0.grant",
                  "name": "The grant read"
                }
              ],
              "ref": "plan.md#s0--readiness",
              "brief": "The record folder and the unit's scripts are saved, the tools are at their pins, the inputs, GitHub and the old clone's recorded path are read, and the grant is read.",
              "started": "2026-11-16T22:37:16Z"
            },
            {
              "id": "S1",
              "name": "Data folder re-verified",
              "state": "todo",
              "rows": [
                "data-reverify"
              ],
              "kind": "check",
              "steps": [
                {
                  "id": "S1.lists",
                  "name": "The 47 checksum lists"
                },
                {
                  "id": "S1.copy",
                  "name": "The data copies against their blob ids"
                },
                {
                  "id": "S1.census",
                  "name": "The files under no list"
                }
              ],
              "ref": "plan.md#s1--the-data-folder-re-verified",
              "brief": "Every checksum list of the data folder verifies from its base, the data copies equal their blob ids, and the files under no list are counted and listed."
            },
            {
              "id": "S2",
              "name": "Follow-ups read",
              "state": "todo",
              "rows": [
                "follow-ups"
              ],
              "kind": "check",
              "steps": [
                {
                  "id": "S2.read",
                  "name": "The follow-ups read"
                }
              ],
              "ref": "plan.md#s2--the-follow-ups-read",
              "brief": "Each follow-up of the phase is read on GitHub and in the records, and its state is recorded."
            },
            {
              "id": "S3",
              "name": "Tools copied",
              "state": "todo",
              "rows": [
                "tools-copy"
              ],
              "kind": "work",
              "steps": [
                {
                  "id": "S3.list",
                  "name": "The list over the source"
                },
                {
                  "id": "S3.copy",
                  "name": "The copy"
                },
                {
                  "id": "S3.verify",
                  "name": "The three proofs"
                },
                {
                  "id": "S3.census",
                  "name": "The copy's census"
                }
              ],
              "ref": "plan.md#s3--the-tools-copied",
              "brief": "The workspace tools are copied byte for byte into the data folder and verified against a list, the four pin lists and the runner's pin."
            },
            {
              "id": "S4",
              "name": "Checks moved",
              "state": "todo",
              "rows": [
                "tools-copy"
              ],
              "kind": "check",
              "steps": [
                {
                  "id": "S4.sources",
                  "name": "The id-source proof"
                },
                {
                  "id": "S4.routes",
                  "name": "Both routes over the same documents"
                }
              ],
              "ref": "plan.md#s4--the-checks-moved",
              "brief": "The commit sets the checks read from the backups are proved equal to the commit maps, and the document checks run from the copy agree with the originals over the same documents."
            },
            {
              "id": "S5",
              "name": "Workspace deleted",
              "state": "todo",
              "rows": [
                "workspace-deletion"
              ],
              "kind": "work",
              "steps": [
                {
                  "id": "S5.guards",
                  "name": "The deletion's guards",
                  "steps": [
                    {
                      "id": "S5.guards.markers",
                      "name": "This run's markers"
                    },
                    {
                      "id": "S5.guards.census",
                      "name": "The workspace's census recorded"
                    },
                    {
                      "id": "S5.guards.copy",
                      "name": "The tools copy read against the source again"
                    }
                  ]
                },
                {
                  "id": "S5.rename",
                  "name": "The rename and its lock probe"
                },
                {
                  "id": "S5.remove",
                  "name": "The renamed folder removed"
                },
                {
                  "id": "S5.leftover",
                  "name": "A leftover removed once more, only when one remains"
                },
                {
                  "id": "S5.gone",
                  "name": "Both paths confirmed absent"
                }
              ],
              "ref": "plan.md#s5--the-workspace-deleted",
              "brief": "The workspace is renamed beside itself, removed and confirmed absent, behind guards."
            },
            {
              "id": "S6",
              "name": "Report posted",
              "state": "todo",
              "rows": [
                "report-table"
              ],
              "kind": "work",
              "steps": [
                {
                  "id": "S6.sources",
                  "name": "The row lines proved"
                },
                {
                  "id": "S6.fill",
                  "name": "The body built"
                },
                {
                  "id": "S6.checks",
                  "name": "The body checked"
                },
                {
                  "id": "S6.request",
                  "name": "The request built and handed off"
                },
                {
                  "id": "S6.send",
                  "name": "The request sent"
                },
                {
                  "id": "S6.reply",
                  "name": "The reply stored"
                },
                {
                  "id": "S6.readback",
                  "name": "The comment read back"
                }
              ],
              "ref": "plan.md#s6--the-report-posted",
              "brief": "The report's body is built from the plan's text and the records, checked, posted on #2 by request and read back."
            },
            {
              "id": "S7",
              "name": "Close-out",
              "state": "todo",
              "rows": [
                "old-clone-path",
                "data-reverify"
              ],
              "kind": "check",
              "steps": [
                {
                  "id": "S7.clone",
                  "name": "The old clone's recorded path"
                },
                {
                  "id": "S7.package",
                  "name": "The package"
                },
                {
                  "id": "S7.lists",
                  "name": "The lists again"
                },
                {
                  "id": "S7.outputs",
                  "name": "The output rule"
                },
                {
                  "id": "S7.sums",
                  "name": "The unit's checksum list"
                }
              ],
              "ref": "plan.md#s7--close-out",
              "brief": "The old clone's path, the package and every remaining list are read, and the unit's outputs and records hold nothing sensitive and are listed."
            }
          ],
          "held": true
        },
        {
          "since": "2026-11-16T22:57:50Z",
          "ended": "2026-11-16T23:28:55Z",
          "endedBy": "halted",
          "to": "implementation",
          "event": {
            "name": "implementation-stage",
            "at": "2026-11-16T23:28:19Z",
            "note": "S4 reported done; S5 current"
          },
          "detail": "The document checks are moved off the workspace. For each of the six repositories the commit map's old column equals the untouched backup's commit set with no differing line (87, 32, 11, 16, 11 and 2 ids), and the manifests hold their recorded sizes. Both routes, the originals and the checks run from the tools copy, pass all four arms over the same pending documents, and their id, path and gate outputs are equal byte for byte. The workspace's deletion waits for its allow line, which the owner has not placed yet.",
          "stages": [
            {
              "id": "S0",
              "name": "Readiness",
              "state": "done",
              "rows": [
                "old-clone-path"
              ],
              "brief": "The record folder and the unit's scripts are saved, the tools are at their pins, the inputs, GitHub and the old clone's recorded path are read, and the grant is read.",
              "kind": "check",
              "steps": [
                {
                  "id": "S0.unit",
                  "name": "The record folder and the unit's data file",
                  "state": "done",
                  "finished": "2026-11-16T22:39:11Z"
                },
                {
                  "id": "S0.save",
                  "name": "The scripts saved and pinned",
                  "state": "done",
                  "finished": "2026-11-16T22:39:45Z"
                },
                {
                  "id": "S0.selftest",
                  "name": "The scripts tried in a sandbox",
                  "state": "done",
                  "finished": "2026-11-16T23:23:47Z"
                },
                {
                  "id": "S0.tools",
                  "name": "The tools at their pins",
                  "state": "done",
                  "finished": "2026-11-16T23:24:02Z"
                },
                {
                  "id": "S0.quick",
                  "name": "The quick gate",
                  "state": "done",
                  "finished": "2026-11-16T23:24:20Z"
                },
                {
                  "id": "S0.pins",
                  "name": "The tool versions",
                  "state": "done",
                  "finished": "2026-11-16T23:24:28Z"
                },
                {
                  "id": "S0.inputs",
                  "name": "The inputs present",
                  "state": "done",
                  "finished": "2026-11-16T23:24:36Z"
                },
                {
                  "id": "S0.github",
                  "name": "GitHub read",
                  "state": "done",
                  "finished": "2026-11-16T23:24:45Z"
                },
                {
                  "id": "S0.clone",
                  "name": "The old clone's recorded path",
                  "state": "done",
                  "finished": "2026-11-16T23:24:52Z"
                },
                {
                  "id": "S0.grant",
                  "name": "The grant read",
                  "state": "done",
                  "finished": "2026-11-16T23:24:58Z"
                }
              ],
              "ref": "plan.md#s0--readiness",
              "started": "2026-11-16T22:37:16Z",
              "finished": "2026-11-16T23:25:19Z",
              "report": "Readiness passed. The unit's 26 scripts and data files were saved again at their corrected pins, and the four sandbox scripts passed all their cases (17, 24, 22 and 16). Every reused tool holds its pin (96 checks), the quick gate passed its 63 deterministic checks, and the tool versions, the inputs, the GitHub reads and the old private repository clone's recorded path (absent) are as expected. The section for the closing of #2 is not given yet, so as things stand #2 is closed by hand after the landing.",
              "result": "passed"
            },
            {
              "id": "S1",
              "name": "Data folder re-verified",
              "state": "done",
              "rows": [
                "data-reverify"
              ],
              "brief": "Every checksum list of the data folder verifies from its base, the data copies equal their blob ids, and the files under no list are counted and listed.",
              "kind": "check",
              "steps": [
                {
                  "id": "S1.lists",
                  "name": "The 47 checksum lists",
                  "state": "done",
                  "finished": "2026-11-16T23:25:36Z"
                },
                {
                  "id": "S1.copy",
                  "name": "The data copies against their blob ids",
                  "state": "done",
                  "finished": "2026-11-16T23:25:47Z"
                },
                {
                  "id": "S1.census",
                  "name": "The files under no list",
                  "state": "done",
                  "finished": "2026-11-16T23:25:54Z"
                }
              ],
              "ref": "plan.md#s1--the-data-folder-re-verified",
              "started": "2026-11-16T23:25:19Z",
              "finished": "2026-11-16T23:26:02Z",
              "report": "The data folder verified. All 47 checksum lists equal their line counts and verify from their bases, the swap log's list by its rule; the 91 files of the three data copies equal their recorded blob ids with 0 mismatches; the census equals the plan's table (964 files, 620 under a list, 344 under none), and the 344 files under no list now have a list of their own, which verifies.",
              "result": "passed"
            },
            {
              "id": "S2",
              "name": "Follow-ups read",
              "state": "done",
              "rows": [
                "follow-ups"
              ],
              "brief": "Each follow-up of the phase is read on GitHub and in the records, and its state is recorded.",
              "kind": "check",
              "steps": [
                {
                  "id": "S2.read",
                  "name": "The follow-ups read",
                  "state": "done",
                  "finished": "2026-11-16T23:26:25Z"
                }
              ],
              "ref": "plan.md#s2--the-follow-ups-read",
              "started": "2026-11-16T23:26:02Z",
              "finished": "2026-11-16T23:26:36Z",
              "report": "Every follow-up of the phase read as expected, 34 reads with no differing value: the rehearsal and legacy repositories private and archived, no deferred deletion, no token-rule gap, KotlinBottools' one settled default-rule finding, 0 machine-local paths in the public texts, the planning branch's traces (16, 1 and 1), #47 open, one sub-issue of #2 open, the CI files present without the cache ignore pattern, and the pull-request refs of GKB2 (1) and BotTools (2).",
              "result": "passed"
            },
            {
              "id": "S3",
              "name": "Tools copied",
              "state": "done",
              "rows": [
                "tools-copy"
              ],
              "brief": "The workspace tools are copied byte for byte into the data folder and verified against a list, the four pin lists and the runner's pin.",
              "kind": "work",
              "steps": [
                {
                  "id": "S3.list",
                  "name": "The list over the source",
                  "state": "done",
                  "finished": "2026-11-16T23:26:52Z"
                },
                {
                  "id": "S3.copy",
                  "name": "The copy",
                  "state": "done",
                  "finished": "2026-11-16T23:27:00Z"
                },
                {
                  "id": "S3.verify",
                  "name": "The three proofs",
                  "state": "done",
                  "finished": "2026-11-16T23:27:14Z"
                },
                {
                  "id": "S3.census",
                  "name": "The copy's census",
                  "state": "done",
                  "finished": "2026-11-16T23:27:26Z"
                }
              ],
              "ref": "plan.md#s3--the-tools-copied",
              "started": "2026-11-16T23:26:36Z",
              "finished": "2026-11-16T23:27:33Z",
              "report": "The workspace tools are copied into the data folder: 139 files in 11 folders, listed before the copy. The copy equals that list with no file missing or extra, every row of the four pin lists (24, 22, 21 and 21, 88 in all) matches the copied file, and the stage runner holds its pin in both places. The copy's census is recorded by name and kind."
            },
            {
              "id": "S4",
              "name": "Checks moved",
              "state": "done",
              "rows": [
                "tools-copy"
              ],
              "brief": "The commit sets the checks read from the backups are proved equal to the commit maps, and the document checks run from the copy agree with the originals over the same documents.",
              "kind": "check",
              "steps": [
                {
                  "id": "S4.sources",
                  "name": "The id-source proof",
                  "state": "done",
                  "finished": "2026-11-16T23:27:47Z"
                },
                {
                  "id": "S4.routes",
                  "name": "Both routes over the same documents",
                  "state": "done",
                  "finished": "2026-11-16T23:28:07Z"
                }
              ],
              "ref": "plan.md#s4--the-checks-moved",
              "started": "2026-11-16T23:27:33Z",
              "finished": "2026-11-16T23:28:19Z",
              "report": "The document checks are moved off the workspace. For each of the six repositories the commit map's old column equals the untouched backup's commit set with no differing line (87, 32, 11, 16, 11 and 2 ids), and the manifests hold their recorded sizes. Both routes, the originals and the checks run from the tools copy, pass all four arms over the same pending documents, and their id, path and gate outputs are equal byte for byte. The workspace's deletion waits for its allow line, which the owner has not placed yet.",
              "result": "passed"
            },
            {
              "id": "S5",
              "name": "Workspace deleted",
              "state": "current",
              "rows": [
                "workspace-deletion"
              ],
              "brief": "The workspace is renamed beside itself, removed and confirmed absent, behind guards.",
              "kind": "work",
              "steps": [
                {
                  "id": "S5.guards",
                  "name": "The deletion's guards",
                  "steps": [
                    {
                      "id": "S5.guards.markers",
                      "name": "This run's markers"
                    },
                    {
                      "id": "S5.guards.census",
                      "name": "The workspace's census recorded"
                    },
                    {
                      "id": "S5.guards.copy",
                      "name": "The tools copy read against the source again"
                    }
                  ]
                },
                {
                  "id": "S5.rename",
                  "name": "The rename and its lock probe"
                },
                {
                  "id": "S5.remove",
                  "name": "The renamed folder removed"
                },
                {
                  "id": "S5.leftover",
                  "name": "A leftover removed once more, only when one remains"
                },
                {
                  "id": "S5.gone",
                  "name": "Both paths confirmed absent"
                }
              ],
              "ref": "plan.md#s5--the-workspace-deleted",
              "started": "2026-11-16T23:28:19Z"
            },
            {
              "id": "S6",
              "name": "Report posted",
              "state": "todo",
              "rows": [
                "report-table"
              ],
              "brief": "The report's body is built from the plan's text and the records, checked, posted on #2 by request and read back.",
              "kind": "work",
              "steps": [
                {
                  "id": "S6.sources",
                  "name": "The row lines proved"
                },
                {
                  "id": "S6.fill",
                  "name": "The body built"
                },
                {
                  "id": "S6.checks",
                  "name": "The body checked"
                },
                {
                  "id": "S6.request",
                  "name": "The request built and handed off"
                },
                {
                  "id": "S6.send",
                  "name": "The request sent"
                },
                {
                  "id": "S6.reply",
                  "name": "The reply stored"
                },
                {
                  "id": "S6.readback",
                  "name": "The comment read back"
                }
              ],
              "ref": "plan.md#s6--the-report-posted"
            },
            {
              "id": "S7",
              "name": "Close-out",
              "state": "todo",
              "rows": [
                "old-clone-path",
                "data-reverify"
              ],
              "brief": "The old clone's path, the package and every remaining list are read, and the unit's outputs and records hold nothing sensitive and are listed.",
              "kind": "check",
              "steps": [
                {
                  "id": "S7.clone",
                  "name": "The old clone's recorded path"
                },
                {
                  "id": "S7.package",
                  "name": "The package"
                },
                {
                  "id": "S7.lists",
                  "name": "The lists again"
                },
                {
                  "id": "S7.outputs",
                  "name": "The output rule"
                },
                {
                  "id": "S7.sums",
                  "name": "The unit's checksum list"
                }
              ],
              "ref": "plan.md#s7--close-out"
            }
          ],
          "held": true,
          "asked": [
            {
              "text": "Place the allow line for the workspace's deletion (the plan's allow line 2, naming delete-ws.sh at sha256 da9b163e…ce1), so the deletion stage can run?",
              "answer": null,
              "asked": "2026-11-16T23:28:55Z",
              "answered": "2026-11-16T23:37:37Z"
            }
          ]
        },
        {
          "since": "2026-11-16T23:37:37Z",
          "ended": "2026-11-16T23:38:00Z",
          "endedBy": "halted",
          "to": "implementation",
          "event": {
            "name": "step-complete",
            "at": "2026-11-16T23:37:51Z"
          },
          "detail": "The owner asked for the deletion's commands to be put to them for permission one by one instead of an allow line; the deletion stage runs on that answer.",
          "stages": [
            {
              "id": "S0",
              "name": "Readiness",
              "state": "done",
              "rows": [
                "old-clone-path"
              ],
              "brief": "The record folder and the unit's scripts are saved, the tools are at their pins, the inputs, GitHub and the old clone's recorded path are read, and the grant is read.",
              "kind": "check",
              "steps": [
                {
                  "id": "S0.unit",
                  "name": "The record folder and the unit's data file",
                  "state": "done",
                  "finished": "2026-11-16T22:39:11Z"
                },
                {
                  "id": "S0.save",
                  "name": "The scripts saved and pinned",
                  "state": "done",
                  "finished": "2026-11-16T22:39:45Z"
                },
                {
                  "id": "S0.selftest",
                  "name": "The scripts tried in a sandbox",
                  "state": "done",
                  "finished": "2026-11-16T23:23:47Z"
                },
                {
                  "id": "S0.tools",
                  "name": "The tools at their pins",
                  "state": "done",
                  "finished": "2026-11-16T23:24:02Z"
                },
                {
                  "id": "S0.quick",
                  "name": "The quick gate",
                  "state": "done",
                  "finished": "2026-11-16T23:24:20Z"
                },
                {
                  "id": "S0.pins",
                  "name": "The tool versions",
                  "state": "done",
                  "finished": "2026-11-16T23:24:28Z"
                },
                {
                  "id": "S0.inputs",
                  "name": "The inputs present",
                  "state": "done",
                  "finished": "2026-11-16T23:24:36Z"
                },
                {
                  "id": "S0.github",
                  "name": "GitHub read",
                  "state": "done",
                  "finished": "2026-11-16T23:24:45Z"
                },
                {
                  "id": "S0.clone",
                  "name": "The old clone's recorded path",
                  "state": "done",
                  "finished": "2026-11-16T23:24:52Z"
                },
                {
                  "id": "S0.grant",
                  "name": "The grant read",
                  "state": "done",
                  "finished": "2026-11-16T23:24:58Z"
                }
              ],
              "ref": "plan.md#s0--readiness",
              "started": "2026-11-16T22:37:16Z",
              "finished": "2026-11-16T23:25:19Z",
              "report": "Readiness passed. The unit's 26 scripts and data files were saved again at their corrected pins, and the four sandbox scripts passed all their cases (17, 24, 22 and 16). Every reused tool holds its pin (96 checks), the quick gate passed its 63 deterministic checks, and the tool versions, the inputs, the GitHub reads and the old private repository clone's recorded path (absent) are as expected. The section for the closing of #2 is not given yet, so as things stand #2 is closed by hand after the landing.",
              "result": "passed"
            },
            {
              "id": "S1",
              "name": "Data folder re-verified",
              "state": "done",
              "rows": [
                "data-reverify"
              ],
              "brief": "Every checksum list of the data folder verifies from its base, the data copies equal their blob ids, and the files under no list are counted and listed.",
              "kind": "check",
              "steps": [
                {
                  "id": "S1.lists",
                  "name": "The 47 checksum lists",
                  "state": "done",
                  "finished": "2026-11-16T23:25:36Z"
                },
                {
                  "id": "S1.copy",
                  "name": "The data copies against their blob ids",
                  "state": "done",
                  "finished": "2026-11-16T23:25:47Z"
                },
                {
                  "id": "S1.census",
                  "name": "The files under no list",
                  "state": "done",
                  "finished": "2026-11-16T23:25:54Z"
                }
              ],
              "ref": "plan.md#s1--the-data-folder-re-verified",
              "started": "2026-11-16T23:25:19Z",
              "finished": "2026-11-16T23:26:02Z",
              "report": "The data folder verified. All 47 checksum lists equal their line counts and verify from their bases, the swap log's list by its rule; the 91 files of the three data copies equal their recorded blob ids with 0 mismatches; the census equals the plan's table (964 files, 620 under a list, 344 under none), and the 344 files under no list now have a list of their own, which verifies.",
              "result": "passed"
            },
            {
              "id": "S2",
              "name": "Follow-ups read",
              "state": "done",
              "rows": [
                "follow-ups"
              ],
              "brief": "Each follow-up of the phase is read on GitHub and in the records, and its state is recorded.",
              "kind": "check",
              "steps": [
                {
                  "id": "S2.read",
                  "name": "The follow-ups read",
                  "state": "done",
                  "finished": "2026-11-16T23:26:25Z"
                }
              ],
              "ref": "plan.md#s2--the-follow-ups-read",
              "started": "2026-11-16T23:26:02Z",
              "finished": "2026-11-16T23:26:36Z",
              "report": "Every follow-up of the phase read as expected, 34 reads with no differing value: the rehearsal and legacy repositories private and archived, no deferred deletion, no token-rule gap, KotlinBottools' one settled default-rule finding, 0 machine-local paths in the public texts, the planning branch's traces (16, 1 and 1), #47 open, one sub-issue of #2 open, the CI files present without the cache ignore pattern, and the pull-request refs of GKB2 (1) and BotTools (2).",
              "result": "passed"
            },
            {
              "id": "S3",
              "name": "Tools copied",
              "state": "done",
              "rows": [
                "tools-copy"
              ],
              "brief": "The workspace tools are copied byte for byte into the data folder and verified against a list, the four pin lists and the runner's pin.",
              "kind": "work",
              "steps": [
                {
                  "id": "S3.list",
                  "name": "The list over the source",
                  "state": "done",
                  "finished": "2026-11-16T23:26:52Z"
                },
                {
                  "id": "S3.copy",
                  "name": "The copy",
                  "state": "done",
                  "finished": "2026-11-16T23:27:00Z"
                },
                {
                  "id": "S3.verify",
                  "name": "The three proofs",
                  "state": "done",
                  "finished": "2026-11-16T23:27:14Z"
                },
                {
                  "id": "S3.census",
                  "name": "The copy's census",
                  "state": "done",
                  "finished": "2026-11-16T23:27:26Z"
                }
              ],
              "ref": "plan.md#s3--the-tools-copied",
              "started": "2026-11-16T23:26:36Z",
              "finished": "2026-11-16T23:27:33Z",
              "report": "The workspace tools are copied into the data folder: 139 files in 11 folders, listed before the copy. The copy equals that list with no file missing or extra, every row of the four pin lists (24, 22, 21 and 21, 88 in all) matches the copied file, and the stage runner holds its pin in both places. The copy's census is recorded by name and kind."
            },
            {
              "id": "S4",
              "name": "Checks moved",
              "state": "done",
              "rows": [
                "tools-copy"
              ],
              "brief": "The commit sets the checks read from the backups are proved equal to the commit maps, and the document checks run from the copy agree with the originals over the same documents.",
              "kind": "check",
              "steps": [
                {
                  "id": "S4.sources",
                  "name": "The id-source proof",
                  "state": "done",
                  "finished": "2026-11-16T23:27:47Z"
                },
                {
                  "id": "S4.routes",
                  "name": "Both routes over the same documents",
                  "state": "done",
                  "finished": "2026-11-16T23:28:07Z"
                }
              ],
              "ref": "plan.md#s4--the-checks-moved",
              "started": "2026-11-16T23:27:33Z",
              "finished": "2026-11-16T23:28:19Z",
              "report": "The document checks are moved off the workspace. For each of the six repositories the commit map's old column equals the untouched backup's commit set with no differing line (87, 32, 11, 16, 11 and 2 ids), and the manifests hold their recorded sizes. Both routes, the originals and the checks run from the tools copy, pass all four arms over the same pending documents, and their id, path and gate outputs are equal byte for byte. The workspace's deletion waits for its allow line, which the owner has not placed yet.",
              "result": "passed"
            },
            {
              "id": "S5",
              "name": "Workspace deleted",
              "state": "current",
              "rows": [
                "workspace-deletion"
              ],
              "brief": "The workspace is renamed beside itself, removed and confirmed absent, behind guards.",
              "kind": "work",
              "steps": [
                {
                  "id": "S5.guards",
                  "name": "The deletion's guards",
                  "steps": [
                    {
                      "id": "S5.guards.markers",
                      "name": "This run's markers",
                      "state": "done",
                      "finished": "2026-11-16T23:37:37Z"
                    },
                    {
                      "id": "S5.guards.census",
                      "name": "The workspace's census recorded",
                      "state": "done",
                      "finished": "2026-11-16T23:37:37Z"
                    },
                    {
                      "id": "S5.guards.copy",
                      "name": "The tools copy read against the source again",
                      "state": "done",
                      "finished": "2026-11-16T23:37:37Z"
                    }
                  ],
                  "state": "done",
                  "finished": "2026-11-16T23:37:37Z"
                },
                {
                  "id": "S5.rename",
                  "name": "The rename and its lock probe",
                  "state": "done",
                  "finished": "2026-11-16T23:37:51Z"
                },
                {
                  "id": "S5.remove",
                  "name": "The renamed folder removed"
                },
                {
                  "id": "S5.leftover",
                  "name": "A leftover removed once more, only when one remains"
                },
                {
                  "id": "S5.gone",
                  "name": "Both paths confirmed absent"
                }
              ],
              "ref": "plan.md#s5--the-workspace-deleted",
              "started": "2026-11-16T23:28:19Z"
            },
            {
              "id": "S6",
              "name": "Report posted",
              "state": "todo",
              "rows": [
                "report-table"
              ],
              "brief": "The report's body is built from the plan's text and the records, checked, posted on #2 by request and read back.",
              "kind": "work",
              "steps": [
                {
                  "id": "S6.sources",
                  "name": "The row lines proved"
                },
                {
                  "id": "S6.fill",
                  "name": "The body built"
                },
                {
                  "id": "S6.checks",
                  "name": "The body checked"
                },
                {
                  "id": "S6.request",
                  "name": "The request built and handed off"
                },
                {
                  "id": "S6.send",
                  "name": "The request sent"
                },
                {
                  "id": "S6.reply",
                  "name": "The reply stored"
                },
                {
                  "id": "S6.readback",
                  "name": "The comment read back"
                }
              ],
              "ref": "plan.md#s6--the-report-posted"
            },
            {
              "id": "S7",
              "name": "Close-out",
              "state": "todo",
              "rows": [
                "old-clone-path",
                "data-reverify"
              ],
              "brief": "The old clone's path, the package and every remaining list are read, and the unit's outputs and records hold nothing sensitive and are listed.",
              "kind": "check",
              "steps": [
                {
                  "id": "S7.clone",
                  "name": "The old clone's recorded path"
                },
                {
                  "id": "S7.package",
                  "name": "The package"
                },
                {
                  "id": "S7.lists",
                  "name": "The lists again"
                },
                {
                  "id": "S7.outputs",
                  "name": "The output rule"
                },
                {
                  "id": "S7.sums",
                  "name": "The unit's checksum list"
                }
              ],
              "ref": "plan.md#s7--close-out"
            }
          ],
          "held": true,
          "asked": [
            {
              "text": "Allow the removal command (delete-ws.sh remove), by placing the deletion's allow line or by approving the command when it is put to you again?",
              "answer": null,
              "asked": "2026-11-16T23:38:00Z",
              "answered": "2026-11-16T23:46:42Z"
            }
          ]
        },
        {
          "since": "2026-11-16T23:46:42Z",
          "ended": "2026-11-16T23:51:28Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-11-16T23:50:59Z",
            "note": "S7 reported done; Quality Review next"
          },
          "detail": "Close-out passed. The old private repository clone's recorded path is still absent and the fresh clone stands; git-filter-repo prints its recorded version and its module holds its recorded sha256. 40 of the 47 checksum lists verify again, the 7 backup lists skipped because their subject is deleted, and the list over the 344 formerly unlisted files verifies. The step outputs, the body, the stored reply, the request file and the records hold no drive-letter path and no 40-digit id (0 STOP lines, 1 RECORD line). The unit's own records are under a checksum list of 141 files, which verifies.",
          "stages": [
            {
              "id": "S0",
              "name": "Readiness",
              "state": "done",
              "rows": [
                "old-clone-path"
              ],
              "brief": "The record folder and the unit's scripts are saved, the tools are at their pins, the inputs, GitHub and the old clone's recorded path are read, and the grant is read.",
              "kind": "check",
              "steps": [
                {
                  "id": "S0.unit",
                  "name": "The record folder and the unit's data file",
                  "state": "done",
                  "finished": "2026-11-16T22:39:11Z"
                },
                {
                  "id": "S0.save",
                  "name": "The scripts saved and pinned",
                  "state": "done",
                  "finished": "2026-11-16T22:39:45Z"
                },
                {
                  "id": "S0.selftest",
                  "name": "The scripts tried in a sandbox",
                  "state": "done",
                  "finished": "2026-11-16T23:23:47Z"
                },
                {
                  "id": "S0.tools",
                  "name": "The tools at their pins",
                  "state": "done",
                  "finished": "2026-11-16T23:24:02Z"
                },
                {
                  "id": "S0.quick",
                  "name": "The quick gate",
                  "state": "done",
                  "finished": "2026-11-16T23:24:20Z"
                },
                {
                  "id": "S0.pins",
                  "name": "The tool versions",
                  "state": "done",
                  "finished": "2026-11-16T23:24:28Z"
                },
                {
                  "id": "S0.inputs",
                  "name": "The inputs present",
                  "state": "done",
                  "finished": "2026-11-16T23:24:36Z"
                },
                {
                  "id": "S0.github",
                  "name": "GitHub read",
                  "state": "done",
                  "finished": "2026-11-16T23:24:45Z"
                },
                {
                  "id": "S0.clone",
                  "name": "The old clone's recorded path",
                  "state": "done",
                  "finished": "2026-11-16T23:24:52Z"
                },
                {
                  "id": "S0.grant",
                  "name": "The grant read",
                  "state": "done",
                  "finished": "2026-11-16T23:24:58Z"
                }
              ],
              "ref": "plan.md#s0--readiness",
              "started": "2026-11-16T22:37:16Z",
              "finished": "2026-11-16T23:25:19Z",
              "report": "Readiness passed. The unit's 26 scripts and data files were saved again at their corrected pins, and the four sandbox scripts passed all their cases (17, 24, 22 and 16). Every reused tool holds its pin (96 checks), the quick gate passed its 63 deterministic checks, and the tool versions, the inputs, the GitHub reads and the old private repository clone's recorded path (absent) are as expected. The section for the closing of #2 is not given yet, so as things stand #2 is closed by hand after the landing.",
              "result": "passed"
            },
            {
              "id": "S1",
              "name": "Data folder re-verified",
              "state": "done",
              "rows": [
                "data-reverify"
              ],
              "brief": "Every checksum list of the data folder verifies from its base, the data copies equal their blob ids, and the files under no list are counted and listed.",
              "kind": "check",
              "steps": [
                {
                  "id": "S1.lists",
                  "name": "The 47 checksum lists",
                  "state": "done",
                  "finished": "2026-11-16T23:25:36Z"
                },
                {
                  "id": "S1.copy",
                  "name": "The data copies against their blob ids",
                  "state": "done",
                  "finished": "2026-11-16T23:25:47Z"
                },
                {
                  "id": "S1.census",
                  "name": "The files under no list",
                  "state": "done",
                  "finished": "2026-11-16T23:25:54Z"
                }
              ],
              "ref": "plan.md#s1--the-data-folder-re-verified",
              "started": "2026-11-16T23:25:19Z",
              "finished": "2026-11-16T23:26:02Z",
              "report": "The data folder verified. All 47 checksum lists equal their line counts and verify from their bases, the swap log's list by its rule; the 91 files of the three data copies equal their recorded blob ids with 0 mismatches; the census equals the plan's table (964 files, 620 under a list, 344 under none), and the 344 files under no list now have a list of their own, which verifies.",
              "result": "passed"
            },
            {
              "id": "S2",
              "name": "Follow-ups read",
              "state": "done",
              "rows": [
                "follow-ups"
              ],
              "brief": "Each follow-up of the phase is read on GitHub and in the records, and its state is recorded.",
              "kind": "check",
              "steps": [
                {
                  "id": "S2.read",
                  "name": "The follow-ups read",
                  "state": "done",
                  "finished": "2026-11-16T23:26:25Z"
                }
              ],
              "ref": "plan.md#s2--the-follow-ups-read",
              "started": "2026-11-16T23:26:02Z",
              "finished": "2026-11-16T23:26:36Z",
              "report": "Every follow-up of the phase read as expected, 34 reads with no differing value: the rehearsal and legacy repositories private and archived, no deferred deletion, no token-rule gap, KotlinBottools' one settled default-rule finding, 0 machine-local paths in the public texts, the planning branch's traces (16, 1 and 1), #47 open, one sub-issue of #2 open, the CI files present without the cache ignore pattern, and the pull-request refs of GKB2 (1) and BotTools (2).",
              "result": "passed"
            },
            {
              "id": "S3",
              "name": "Tools copied",
              "state": "done",
              "rows": [
                "tools-copy"
              ],
              "brief": "The workspace tools are copied byte for byte into the data folder and verified against a list, the four pin lists and the runner's pin.",
              "kind": "work",
              "steps": [
                {
                  "id": "S3.list",
                  "name": "The list over the source",
                  "state": "done",
                  "finished": "2026-11-16T23:26:52Z"
                },
                {
                  "id": "S3.copy",
                  "name": "The copy",
                  "state": "done",
                  "finished": "2026-11-16T23:27:00Z"
                },
                {
                  "id": "S3.verify",
                  "name": "The three proofs",
                  "state": "done",
                  "finished": "2026-11-16T23:27:14Z"
                },
                {
                  "id": "S3.census",
                  "name": "The copy's census",
                  "state": "done",
                  "finished": "2026-11-16T23:27:26Z"
                }
              ],
              "ref": "plan.md#s3--the-tools-copied",
              "started": "2026-11-16T23:26:36Z",
              "finished": "2026-11-16T23:27:33Z",
              "report": "The workspace tools are copied into the data folder: 139 files in 11 folders, listed before the copy. The copy equals that list with no file missing or extra, every row of the four pin lists (24, 22, 21 and 21, 88 in all) matches the copied file, and the stage runner holds its pin in both places. The copy's census is recorded by name and kind."
            },
            {
              "id": "S4",
              "name": "Checks moved",
              "state": "done",
              "rows": [
                "tools-copy"
              ],
              "brief": "The commit sets the checks read from the backups are proved equal to the commit maps, and the document checks run from the copy agree with the originals over the same documents.",
              "kind": "check",
              "steps": [
                {
                  "id": "S4.sources",
                  "name": "The id-source proof",
                  "state": "done",
                  "finished": "2026-11-16T23:27:47Z"
                },
                {
                  "id": "S4.routes",
                  "name": "Both routes over the same documents",
                  "state": "done",
                  "finished": "2026-11-16T23:28:07Z"
                }
              ],
              "ref": "plan.md#s4--the-checks-moved",
              "started": "2026-11-16T23:27:33Z",
              "finished": "2026-11-16T23:28:19Z",
              "report": "The document checks are moved off the workspace. For each of the six repositories the commit map's old column equals the untouched backup's commit set with no differing line (87, 32, 11, 16, 11 and 2 ids), and the manifests hold their recorded sizes. Both routes, the originals and the checks run from the tools copy, pass all four arms over the same pending documents, and their id, path and gate outputs are equal byte for byte. The workspace's deletion waits for its allow line, which the owner has not placed yet.",
              "result": "passed"
            },
            {
              "id": "S5",
              "name": "Workspace deleted",
              "state": "done",
              "rows": [
                "workspace-deletion"
              ],
              "brief": "The workspace is renamed beside itself, removed and confirmed absent, behind guards.",
              "kind": "work",
              "steps": [
                {
                  "id": "S5.guards",
                  "name": "The deletion's guards",
                  "steps": [
                    {
                      "id": "S5.guards.markers",
                      "name": "This run's markers",
                      "state": "done",
                      "finished": "2026-11-16T23:37:37Z"
                    },
                    {
                      "id": "S5.guards.census",
                      "name": "The workspace's census recorded",
                      "state": "done",
                      "finished": "2026-11-16T23:37:37Z"
                    },
                    {
                      "id": "S5.guards.copy",
                      "name": "The tools copy read against the source again",
                      "state": "done",
                      "finished": "2026-11-16T23:37:37Z"
                    }
                  ],
                  "state": "done",
                  "finished": "2026-11-16T23:37:37Z"
                },
                {
                  "id": "S5.rename",
                  "name": "The rename and its lock probe",
                  "state": "done",
                  "finished": "2026-11-16T23:37:51Z"
                },
                {
                  "id": "S5.remove",
                  "name": "The renamed folder removed",
                  "state": "done",
                  "finished": "2026-11-16T23:46:42Z"
                },
                {
                  "id": "S5.leftover",
                  "name": "A leftover removed once more, only when one remains"
                },
                {
                  "id": "S5.gone",
                  "name": "Both paths confirmed absent",
                  "state": "done",
                  "finished": "2026-11-16T23:46:44Z"
                }
              ],
              "ref": "plan.md#s5--the-workspace-deleted",
              "started": "2026-11-16T23:28:19Z",
              "finished": "2026-11-16T23:46:44Z",
              "report": "The workspace is deleted: the guards passed (10234 files, 5966 folders, 791 MB, every source file equal to its copy), it was moved aside on the first try, removed with nothing left over, and both paths read absent with the data folder and the checkout as before. No deviation."
            },
            {
              "id": "S6",
              "name": "Report posted",
              "state": "done",
              "rows": [
                "report-table"
              ],
              "brief": "The report's body is built from the plan's text and the records, checked, posted on #2 by request and read back.",
              "kind": "work",
              "steps": [
                {
                  "id": "S6.sources",
                  "name": "The row lines proved",
                  "state": "done",
                  "finished": "2026-11-16T23:47:23Z"
                },
                {
                  "id": "S6.fill",
                  "name": "The body built",
                  "state": "done",
                  "finished": "2026-11-16T23:47:29Z"
                },
                {
                  "id": "S6.checks",
                  "name": "The body checked",
                  "state": "done",
                  "finished": "2026-11-16T23:47:40Z"
                },
                {
                  "id": "S6.request",
                  "name": "The request built and handed off",
                  "state": "done",
                  "finished": "2026-11-16T23:47:47Z"
                },
                {
                  "id": "S6.send",
                  "name": "The request sent",
                  "state": "done",
                  "finished": "2026-11-16T23:49:00Z"
                },
                {
                  "id": "S6.reply",
                  "name": "The reply stored",
                  "state": "done",
                  "finished": "2026-11-16T23:49:53Z"
                },
                {
                  "id": "S6.readback",
                  "name": "The comment read back",
                  "state": "done",
                  "finished": "2026-11-16T23:50:00Z"
                }
              ],
              "ref": "plan.md#s6--the-report-posted",
              "started": "2026-11-16T23:46:44Z",
              "finished": "2026-11-16T23:50:06Z",
              "report": "The residual-exposure report is posted on #2 as one comment. Its body was built from the plan's text with the 12 counts of this unit's own steps filled in (17,602 bytes, 148 lines), after every source line it draws on was found in its record. It passed the four document checks, the vocabulary scan and the shape checks before it was sent once. Read back from GitHub, it is the only comment with the report's title, it is the newest on #2, and its text equals the body."
            },
            {
              "id": "S7",
              "name": "Close-out",
              "state": "done",
              "rows": [
                "old-clone-path",
                "data-reverify"
              ],
              "brief": "The old clone's path, the package and every remaining list are read, and the unit's outputs and records hold nothing sensitive and are listed.",
              "kind": "check",
              "steps": [
                {
                  "id": "S7.clone",
                  "name": "The old clone's recorded path",
                  "state": "done",
                  "finished": "2026-11-16T23:50:17Z"
                },
                {
                  "id": "S7.package",
                  "name": "The package",
                  "state": "done",
                  "finished": "2026-11-16T23:50:24Z"
                },
                {
                  "id": "S7.lists",
                  "name": "The lists again",
                  "state": "done",
                  "finished": "2026-11-16T23:50:34Z"
                },
                {
                  "id": "S7.outputs",
                  "name": "The output rule",
                  "state": "done",
                  "finished": "2026-11-16T23:50:43Z"
                },
                {
                  "id": "S7.sums",
                  "name": "The unit's checksum list",
                  "state": "done",
                  "finished": "2026-11-16T23:50:50Z"
                }
              ],
              "ref": "plan.md#s7--close-out",
              "started": "2026-11-16T23:50:06Z",
              "finished": "2026-11-16T23:50:59Z",
              "report": "Close-out passed. The old private repository clone's recorded path is still absent and the fresh clone stands; git-filter-repo prints its recorded version and its module holds its recorded sha256. 40 of the 47 checksum lists verify again, the 7 backup lists skipped because their subject is deleted, and the list over the 344 formerly unlisted files verifies. The step outputs, the body, the stored reply, the request file and the records hold no drive-letter path and no 40-digit id (0 STOP lines, 1 RECORD line). The unit's own records are under a checksum list of 141 files, which verifies.",
              "result": "passed"
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-11-16T23:51:28Z",
          "ended": "2026-11-17T00:05:45Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-11-16T23:51:28Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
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
              "note": "The sandbox tries passed again: the four sandbox scripts ran 79 cases, all passed (gating 41, component 22, integration 16), their output matching the recorded outputs line for line, and every stage's recorded results meet the plan. 16 findings (5 minor, 11 other; 7 test, 9 code). Open before the landing: the as-built record and the consequences are not yet reconciled with the run, the test plan claims more deletion-guard coverage than the sandbox tries hold, two reading scripts have no sandbox case, and the landing's document checks are still to run. They touch the workspace deletion, the report table, the data folder's re-verification and the follow-ups. The work itself is done; the fixes are to the unit's documents."
            }
          ]
        },
        {
          "since": "2026-11-17T00:07:08Z",
          "ended": "2026-11-17T00:40:17Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-11-17T00:27:55Z",
            "note": "Quality Review 2: running"
          },
          "detail": "Quality Review 2 running.",
          "qa": [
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
              "note": "The sandbox tries passed again: the four sandbox scripts ran 79 cases, all passed (component 63, integration 16), and every point of Quality Review 1 is settled. 8 findings (8 minor; 5 test, 3 code), all wording fixes to the unit's documents, made in place with no additional review: more untested stops and two more failed-read gaps named, the test-set rows aligned with the sets' definitions, one more output-label deviation recorded, two phase notes worded as following the landing, and the landing's document checks run again over the final pending set. They touch the workspace's deletion, the residual-exposure report, the data folder's re-verification and the follow-ups."
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-11-17T00:40:17Z",
          "ended": "2026-11-17T00:50:00Z",
          "endedBy": "document",
          "to": "document",
          "event": {
            "name": "implementation-stage",
            "at": "2026-11-17T00:50:00Z",
            "note": "3 of 3 sub-steps done"
          },
          "detail": "The wording fixes are made: every stop no sandbox case makes fail is named script by script, four scripts' failed-read gaps are recorded, the test-set rule treats the local platform as the scripts' runtime, one more output label is a deviation, the phase notes say what follows the landing, and the closing's allow line is recorded as not known to be placed.",
          "remediation": {
            "pass": 2,
            "route": "on-the-spot",
            "steps": [
              {
                "name": "Untested stops and failed-read gaps named in full",
                "state": "done",
                "finished": "2026-11-17T00:50:00Z",
                "report": "The wording fixes are made: every stop no sandbox case makes fail is named script by script, four scripts' failed-read gaps are recorded, the test-set rule treats the local platform as the scripts' runtime, one more output label is a deviation, the phase notes say what follows the landing, and the closing's allow line is recorded as not known to be placed."
              },
              {
                "name": "Test-set rule stated for the local platform",
                "state": "done",
                "finished": "2026-11-17T00:50:00Z",
                "report": "The wording fixes are made: every stop no sandbox case makes fail is named script by script, four scripts' failed-read gaps are recorded, the test-set rule treats the local platform as the scripts' runtime, one more output label is a deviation, the phase notes say what follows the landing, and the closing's allow line is recorded as not known to be placed."
              },
              {
                "name": "Output-label deviation and phase notes worded",
                "state": "done",
                "finished": "2026-11-17T00:50:00Z",
                "report": "The wording fixes are made: every stop no sandbox case makes fail is named script by script, four scripts' failed-read gaps are recorded, the test-set rule treats the local platform as the scripts' runtime, one more output label is a deviation, the phase notes say what follows the landing, and the closing's allow line is recorded as not known to be placed."
              }
            ]
          },
          "qa": [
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
              "note": "The sandbox tries passed again: the four sandbox scripts ran 79 cases, all passed (component 63, integration 16), and every point of Quality Review 1 is settled. 8 findings (8 minor; 5 test, 3 code), all wording fixes to the unit's documents, made in place with no additional review: more untested stops and two more failed-read gaps named, the test-set rows aligned with the sets' definitions, one more output-label deviation recorded, two phase notes worded as following the landing, and the landing's document checks run again over the final pending set. They touch the workspace's deletion, the residual-exposure report, the data folder's re-verification and the follow-ups."
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-11-17T00:50:00Z",
          "ended": "2026-11-17T01:12:18Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-11-17T01:09:56Z",
            "note": "4 of 4 tasks done"
          },
          "detail": "Document: 4 of 4 tasks done; every task done.",
          "document": {
            "tasks": [
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "finished": "2026-11-17T00:50:00Z",
                "report": "The plan, the as-built record and the consequences are reconciled with the build; README and CHANGELOG stay as they are."
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "finished": "2026-11-17T00:50:00Z",
                "report": "The plan, the as-built record and the consequences are reconciled with the build; README and CHANGELOG stay as they are."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-11-17T01:00:49Z",
                "finished": "2026-11-17T01:05:56Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-11-17T01:05:56Z",
                "finished": "2026-11-17T01:09:56Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-11-17T01:12:18Z",
          "ended": "2026-11-17T01:13:03Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-11-17T01:12:18Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-11-17T01:13:03Z",
          "ended": "2026-11-17T01:13:11Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "merge",
            "at": "2026-11-17T01:13:03Z",
            "note": "merging PR #49"
          },
          "detail": "Merge: merging it in PR #49."
        }
      ]
    },
    "next": null,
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
        "note": "The sandbox tries passed again: the four sandbox scripts ran 79 cases, all passed (component 63, integration 16), and every point of Quality Review 1 is settled. 8 findings (8 minor; 5 test, 3 code), all wording fixes to the unit's documents, made in place with no additional review: more untested stops and two more failed-read gaps named, the test-set rows aligned with the sets' definitions, one more output-label deviation recorded, two phase notes worded as following the landing, and the landing's document checks run again over the final pending set. They touch the workspace's deletion, the residual-exposure report, the data folder's re-verification and the follow-ups."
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
    "waits": [
      {
        "step": "implementation",
        "since": "2026-11-16T22:43:24Z",
        "ended": "2026-11-16T22:57:50Z",
        "by": "halted"
      },
      {
        "step": "implementation",
        "since": "2026-11-16T23:28:55Z",
        "ended": "2026-11-16T23:37:37Z",
        "by": "halted"
      },
      {
        "step": "implementation",
        "since": "2026-11-16T23:38:00Z",
        "ended": "2026-11-16T23:46:42Z",
        "by": "halted"
      },
      {
        "step": "remediation",
        "since": "2026-11-17T00:05:45Z",
        "ended": "2026-11-17T00:07:08Z",
        "by": "halted"
      }
    ],
    "asked": [
      {
        "step": "implementation",
        "text": "Place the allow line for the workspace's deletion (the plan's allow line 2, naming delete-ws.sh at sha256 da9b163e…ce1), so the deletion stage can run?",
        "answer": null,
        "asked": "2026-11-16T23:28:55Z",
        "answered": "2026-11-16T23:37:37Z"
      },
      {
        "step": "implementation",
        "text": "Allow the removal command (delete-ws.sh remove), by placing the deletion's allow line or by approving the command when it is put to you again?",
        "answer": null,
        "asked": "2026-11-16T23:38:00Z",
        "answered": "2026-11-16T23:46:42Z"
      },
      {
        "step": "remediation",
        "text": "The unit spans two systems, the residual-exposure report and the workspace cleanup, as the phase design assigned it, and its work has already run. Does it land as one unit, with the review's remaining points fixed in its documents?",
        "options": [
          "Land it as one unit (recommended)",
          "Split it into a plan for each system"
        ],
        "answer": null,
        "asked": "2026-11-17T00:05:45Z",
        "answered": "2026-11-17T00:07:08Z"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "finished": "2026-11-17T00:50:00Z",
          "report": "The plan, the as-built record and the consequences are reconciled with the build; README and CHANGELOG stay as they are."
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "finished": "2026-11-17T00:50:00Z",
          "report": "The plan, the as-built record and the consequences are reconciled with the build; README and CHANGELOG stay as they are."
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-11-17T01:00:49Z",
          "finished": "2026-11-17T01:05:56Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-11-17T01:05:56Z",
          "finished": "2026-11-17T01:09:56Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Research verified, in #2's run",
      "date": "2026-10-21",
      "ref": "../research/README.md",
      "note": "written on this board when the run started, from #2's research (findings 3 on what the exit tests prove and cannot prove, findings 4 on the data copy's re-verification) and its architecture's layout of the data folder and the workspace (§5), the residual measurement (§6.6), the cleanup (§6.7) and the report (§12.4), with this unit's row in §15, the risks in §16 and what units 1 to 7 hand on in their consequences"
    },
    {
      "column": "considered",
      "label": "Architecture signed off, in #2's run",
      "date": "2026-11-07",
      "ref": "../architecture.md",
      "note": "the options #2's architecture weighed for this unit: its non-goals (§4), the workspace layout and its dated note on the old clone (§5.2), the cleanup (§6.7) and the risks (§16); the unit's own plan adds to them at plan acceptance"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-11-16",
      "ref": "plan.md",
      "note": "eight stages: readiness at once; the data folder re-verified, the follow-ups read, the tools copied and the landing's document checks moved onto the copy, all before the workspace's deletion behind its guards; then the report built from the plan's text, checked five ways, posted on #2 by one request and read back; and a close-out. The owner's three asks are given up front, the landing's checks run from the tools copy, and #2 is closed after the landing under its own section. The plan adds to the phase design's options the alternatives it rules out itself"
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-11-17",
      "ref": "PR #49",
      "note": "merged as 3625163"
    }
  ],
  "trail": [
    {
      "date": "2026-11-16",
      "column": "gap",
      "label": "Sized; the plan starts"
    },
    {
      "date": "2026-11-16",
      "column": "gap",
      "label": "Nothing to research; the plan next"
    },
    {
      "date": "2026-11-16",
      "column": "verdict",
      "label": "Plan stage: write · re-pass: done — The re-validation found every input of the cleanup in place, the six report rows, the records, the tool folders at their pins and the old clone's path absent, with one record appended to the swap log after its checksum list and document checks that need the workspace's backups."
    },
    {
      "date": "2026-11-16",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The draft holds the cleanup in eight stages, from readiness through the data folder's re-verification, the tools copy, the moved document checks and the workspace's deletion to the posted report and the close-out, with the report's full text, 26 pinned files and the closing of #2 after the landing."
    },
    {
      "date": "2026-11-16",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The check accepted the plan after correcting it in place: the id check names the five legacy repositories with a separate check of KotlinBottools' ids over the hand-written documents, the request step prints no path, the deletion's allow line names every command it covers, and six pinned files were pinned again."
    },
    {
      "date": "2026-11-16",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — The consequences record the report on #2 and its closing, the workspace's deletion with everything it removes, the data folder's additions, and every follow-up of the phase with who carries it out."
    },
    {
      "date": "2026-11-16",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-11-16",
      "column": "built",
      "label": "Branch `docs/issue-28-residual-exposure-report-workspace-cleanup` cut; implementation starts at S0"
    },
    {
      "date": "2026-11-16",
      "column": "built",
      "label": "Halted at implementation: waiting on you (The owner's word to take the run up again; the run was stopped during readiness, with the scripts saved and the sandbox tries of the census, the tools copy and the final list failing, so the plan's scripts are to be re-passed before the run goes on.)"
    },
    {
      "date": "2026-11-16",
      "column": "built",
      "label": "Resumed at implementation"
    },
    {
      "date": "2026-11-16",
      "column": "built",
      "label": "Open point resolved: The sandbox tries of the census, the tools copy and the final list fail on 6 cases; the scripts are to be corrected in the plan with new pins before the unit goes on."
    },
    {
      "date": "2026-11-16",
      "column": "built",
      "label": "S0 done; S1 current: Data folder re-verified"
    },
    {
      "date": "2026-11-16",
      "column": "built",
      "label": "S1 done; S2 current: Follow-ups read"
    },
    {
      "date": "2026-11-16",
      "column": "built",
      "label": "S2 done; S3 current: Tools copied"
    },
    {
      "date": "2026-11-16",
      "column": "built",
      "label": "S3 done; S4 current: Checks moved"
    },
    {
      "date": "2026-11-16",
      "column": "built",
      "label": "S4 done; S5 current: Workspace deleted"
    },
    {
      "date": "2026-11-16",
      "column": "built",
      "label": "Halted at implementation: waiting on you (the owner placing the workspace deletion's allow line (the plan's section The grant, item 3))"
    },
    {
      "date": "2026-11-16",
      "column": "built",
      "label": "Halted at implementation: waiting on you (the owner allowing the removal command of the deletion stage)"
    },
    {
      "date": "2026-11-16",
      "column": "built",
      "label": "S5 done; S6 current: Report posted"
    },
    {
      "date": "2026-11-16",
      "column": "built",
      "label": "S6 done; S7 current: Close-out"
    },
    {
      "date": "2026-11-16",
      "column": "built",
      "label": "Implementation done (8 stages); Quality Review next"
    },
    {
      "date": "2026-11-16",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-11-17",
      "column": "built",
      "label": "Quality Review 1: changes requested, 16 findings (5 minor, 11 other; 7 test, 9 code)"
    },
    {
      "date": "2026-11-17",
      "column": "built",
      "label": "Halted at Correction: waiting on you (the owner's decision on whether the unit lands as one unit across its two systems (the residual-exposure report and the cleanup), as the phase design assigned it)"
    },
    {
      "date": "2026-11-17",
      "column": "built",
      "label": "Resumed at Quality Review"
    },
    {
      "date": "2026-11-17",
      "column": "built",
      "label": "Implementation done (8 stages)"
    },
    {
      "date": "2026-11-17",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-11-17",
      "column": "built",
      "label": "Quality Review 2: changes requested, 8 findings (8 minor; 5 test, 3 code)"
    },
    {
      "date": "2026-11-17",
      "column": "built",
      "label": "Correction of Quality Review 2: 3 sub-steps done; every sub-step done"
    },
    {
      "date": "2026-11-17",
      "column": "built",
      "label": "Document: 2 of 4 tasks done"
    },
    {
      "date": "2026-11-17",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-11-17",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-11-17",
      "column": "built",
      "label": "Document: every task done"
    },
    {
      "date": "2026-11-17",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-11-17",
      "column": "built",
      "label": "Merge: merging it in PR #49",
      "ref": "PR #49"
    },
    {
      "date": "2026-11-17",
      "column": "built",
      "label": "Landed in PR #49, merge 3625163",
      "ref": "PR #49"
    }
  ],
  "rows": [
    {
      "id": "report-table",
      "group": "The report",
      "name": "The residual-exposure report: one table from the six repositories' report rows, posted on #2",
      "system": "residual-exposure",
      "where": "the report comment on #2 · each `report-row.txt` in `BotLegacyData/rewrite/<repo>`",
      "gap": {
        "kind": "missing",
        "summary": "No single record yet says what GitHub still serves of the six old histories. The phase requires the residual exposure measured and reported, not assumed away; each rewrite unit left its repositories' report rows in counts in the data folder, and they are still to be compiled into one table on #2, with KotlinBottools' public window and what the exit tests cannot prove.",
        "evidence": [
          "`../architecture.md:119` — the residual exposure is measured and reported, not assumed away",
          "`../architecture.md:1342` — each rewrite unit's as-built record carries its repositories' rows; unit 8 compiles them into one table and posts it on #2",
          "`../architecture.md:1359` — the report states what the exit tests proved and what they cannot prove",
          "`../23-kotlinbottools-rewrite-and-swap/consequences.md:38` — KotlinBottools' public window ran from 2026-11-08 until the swap made it private on 2026-11-11",
          "`../25-kotlinbottools-publish/consequences.md:112` — KotlinBottools' row: the anonymous tallies, the activity-feed membership, the public window and the time of the change to public",
          "`../26-gkb2-gkb-rewrite/consequences.md:146` — GKB2's and GKB's report rows, with GKB2's pull-request residual",
          "`../27-rewrite-bottools-and-the-private-repositories/41-residual-measurement/consequences.md:124` — the report rows of BotTools and the private repositories, of 31, 16 and 16 lines"
        ],
        "source": "../architecture.md §1.1, §6.6, §12.4; the units' consequences §4",
        "link": "../architecture.md#124-the-report"
      },
      "options": [
        {
          "id": "compile-and-post",
          "name": "One table in counts, compiled from each repository's report row and posted on #2, with what the exit tests proved and what they cannot prove",
          "verdict": "accepted",
          "why": "Each rewrite unit's as-built record carries its repositories' rows, so the report compiles what was measured after each push; every result is a tally, and nothing under the data folder is printed or quoted.",
          "source": "../architecture.md §5.1, §6.6, §12.4",
          "link": "../architecture.md#124-the-report"
        },
        {
          "id": "closing-keyword",
          "name": "A closing keyword for #2 in this unit's pull request",
          "verdict": "declined",
          "why": "Closing an issue is a write the request service makes only under a section that names it, so #2 is closed after the landing by its own guarded request, or by the owner by hand when that section is not given.",
          "source": "plan.md The grant, item 1; After the landing: the closing of #2",
          "link": "plan.md#the-grant"
        },
        {
          "id": "edit-tracking-body",
          "name": "Edit #2's body to match the phase as it was carried out",
          "verdict": "declined",
          "why": "#2's body stays unchanged: the report's last section states each departure from it, and the phase documents carry their dated callouts.",
          "source": "plan.md Non-goals; consequences.md §2.1",
          "link": "plan.md#non-goals"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The residual-exposure report is one comment on #2, written in full in the plan, with every count taken from the six repositories' report rows and the earlier units' records.",
            "ref": "plan.md#the-report",
            "excerpt": {
              "ref": "plan.md#the-report",
              "heading": "The report",
              "paragraph": "Where the text lives. The report's full text is Appendix A: five parts of Markdown that the run saves as `report-1.md` to `report-5.md`, with a table of the row lines every count of it draws on (`report-sources-1.tsv` and `report-sources-2.tsv`). The text states every count the earlier units recorded as a fixed number; the only variables are named placeholders for the counts this unit's own steps produce:",
              "hash": "4974e767b4d9"
            }
          },
          {
            "text": "Every row line the report draws on is proved present in its source file before the body is built, and only the counts this unit's own steps produce are filled in.",
            "ref": "plan.md#the-report",
            "excerpt": {
              "ref": "plan.md#the-report",
              "heading": "The report",
              "paragraph": "Where the text lives. The report's full text is Appendix A: five parts of Markdown that the run saves as `report-1.md` to `report-5.md`, with a table of the row lines every count of it draws on (`report-sources-1.tsv` and `report-sources-2.tsv`). The text states every count the earlier units recorded as a fixed number; the only variables are named placeholders for the counts this unit's own steps produce:",
              "hash": "4974e767b4d9"
            }
          },
          {
            "text": "The report states what the exit tests proved and the four things they cannot prove, each feed read's validity, an outcome for each acceptance criterion of the phase and the departures from #2's body, which stays unchanged.",
            "ref": "plan.md#appendix-a--the-report",
            "excerpt": {
              "ref": "plan.md#appendix-a--the-report",
              "heading": "Appendix A — The report",
              "paragraph": "The report's text, whole. The run saves it as five files (`report-1.md` to `report-5.md`, concatenated in order, each block's lines LF-ended with the last line's newline kept), proves the lines of `report-sources-1.tsv` and `report-sources-2.tsv` against their source files, fills the twelve `{{NAME}}` placeholders from `records.env` and posts the result. Every other figure is fixed text taken from the six report rows, KotlinBottools' other records and the earlier units' as-built records; the links are reference links defined at the end of part 5. The body's first line is the fixed title line.",
              "hash": "daf2711589d7"
            }
          },
          {
            "text": "The body passes the document checks from the tools copy, the internal-names scan and a check for any hexadecimal run before it is posted, after the cleanup and before the landing.",
            "ref": "plan.md#the-report",
            "excerpt": {
              "ref": "plan.md#the-report",
              "heading": "The report",
              "paragraph": "Where the text lives. The report's full text is Appendix A: five parts of Markdown that the run saves as `report-1.md` to `report-5.md`, with a table of the row lines every count of it draws on (`report-sources-1.tsv` and `report-sources-2.tsv`). The text states every count the earlier units recorded as a fixed number; the only variables are named placeholders for the counts this unit's own steps produce:",
              "hash": "4974e767b4d9"
            }
          },
          {
            "text": "The posted comment is read back and compared with the body by sha256, and it is never posted twice.",
            "ref": "plan.md#the-report",
            "excerpt": {
              "ref": "plan.md#the-report",
              "heading": "The report",
              "paragraph": "Where the text lives. The report's full text is Appendix A: five parts of Markdown that the run saves as `report-1.md` to `report-5.md`, with a table of the row lines every count of it draws on (`report-sources-1.tsv` and `report-sources-2.tsv`). The text states every count the earlier units recorded as a fixed number; the only variables are named placeholders for the counts this unit's own steps produce:",
              "hash": "4974e767b4d9"
            }
          },
          {
            "text": "#2 is closed as completed after the landing by one guarded request under its own section.",
            "ref": "plan.md#after-the-landing-the-closing-of-2",
            "excerpt": {
              "ref": "plan.md#after-the-landing-the-closing-of-2",
              "heading": "After the landing: the closing of #2",
              "paragraph": "Not a stage of the run and not part of the landing: it follows the merge of this unit's pull request, which closes #28, the last open unit of #2. The run sends one `close-issue` request under the section `phase-0-tracking-2-close` (\"The grant\", item 1). When that section was not given, the owner closes #2 by hand and nothing is sent.",
              "hash": "6f86ebb5131c"
            }
          }
        ],
        "defense": "The report's text is the plan's own, so what the comment says is fixed before the run, and the run fills only the counts its own steps produce. It is built after the deletion, from the data folder alone, so that it is true when it is posted, and it is the one write to GitHub before the landing: an ordinary request, checked five ways first, read back after, and never sent twice. #2 is closed after the landing, so the report is on it when it closes.",
        "steps": [
          {
            "id": "S6.sources",
            "what": "The row lines every count draws on proved present in their source files of the data folder.",
            "check": "14 `ok` lines, each file's line count as recorded, and `STAGE S6.sources OK`",
            "link": "plan.md#s6--the-report-posted"
          },
          {
            "id": "S6.fill",
            "what": "The body built from the report's five parts, its twelve placeholders filled from the recorded values.",
            "check": "`ok    12 placeholders filled, none left, no value unused` and `STAGE S6.fill OK`",
            "link": "plan.md#s6--the-report-posted"
          },
          {
            "id": "S6.checks",
            "what": "The body checked five ways: the four document checks from the tools copy, the finding tool, no hexadecimal run or drive-letter path, its form, and its contents.",
            "check": "the four `STAGE D.<arm> OK` lines, the finding tool finding nothing, and `STAGE S6.checks OK`",
            "link": "plan.md#the-report"
          },
          {
            "id": "S6.send",
            "what": "One `comment` request on #2 written by file and sent once, its sha256 compared with the file first.",
            "check": "a `done` reply, stored at `S6.reply`",
            "link": "plan.md#s6--the-report-posted"
          },
          {
            "id": "S6.readback",
            "what": "The comment read back from GitHub and compared with the body.",
            "check": "exactly one comment begins with the title line and is the newest, equal by sha256, and `STAGE S6.readback OK`",
            "link": "plan.md#s6--the-report-posted"
          },
          {
            "id": "close-2",
            "what": "After the landing, #2 closed by one guarded `close-issue` request under its own section.",
            "check": "`UNITS-CLOSED`, `TRACKING-OPEN`, `REPORT-PRESENT` and `TRACKING-CLOSED`, then `CLOSED COMPLETED` read back",
            "link": "plan.md#after-the-landing-the-closing-of-2"
          }
        ],
        "tests": [
          "component — `selftest-3.sh`'s 22 sandbox cases: the row-line proof, the fill, the request and the read-back against a made-up comments document",
          "integration — `S6.readback` and the closing's read-back against the real GitHub",
          "nonfunctional — the body's checks (no 7-digit hexadecimal run with a letter, the finding tool's lists) and `S7.outputs` over the body, the replies and the request file",
          "uat — the owner's reading of the posted comment and of #2's closing"
        ],
        "risks": [
          "A posted comment cannot be edited by the unit: a difference read back beyond carriage returns and trailing newlines is handed back with the comment left in place, and replaced only by an edit the owner grants (assumption A7)",
          "Another comment on #2 between the post and the read-back stops the unit with the state read (A8)",
          "The closing races the landing: its first guard needs all eight units closed, so it is sent after the merge; with no section given the owner closes #2 by hand (A9)",
          "A count in the plan's text found wrong later is not edited by the unit: its correction is the owner's, recorded in the consequences"
        ],
        "source": "plan.md The report; S6 — The report posted; After the landing: the closing of #2; Appendix A",
        "link": "plan.md#the-report"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "The report was posted on #2 as one comment, 17,602 bytes in 148 lines: the five parts of the plan's text joined, with every count the earlier units recorded fixed in it and its 12 placeholders filled from the unit's own records.",
            "state": "as-planned",
            "ref": "final-implementation.md#1-what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#1-what-was-built",
              "heading": "1. What was built",
              "paragraph": "The report on #2. One comment, #issuecomment-6932942675, created at 23:49:00Z by the comment request's first attempt. Its text is the body `S6.fill` built: the five parts of plan, Appendix A joined, 17,602 bytes in 148 lines, with its 12 placeholders filled from the unit's own records. `S6.readback` found it the one comment on #2 that begins with the title line, the newest, and equal to the body (§3.6). Its first table and its filled section are in §4. · The data folder, verified and listed in full. Its 47 checksum lists verified from their bases, the 91 files of the three data copies equal …",
              "hash": "f5d151d770b3"
            }
          },
          {
            "text": "Every row line the report draws on was found in its source file, each file at its recorded line count, before the body was built, and the fill left no placeholder and no value unused.",
            "state": "as-planned",
            "ref": "final-implementation.md#36-the-report-s6",
            "excerpt": {
              "ref": "final-implementation.md#36-the-report-s6",
              "heading": "3.6 The report (`S6`)",
              "paragraph": "`S6.sources`: 14 `ok` lines and `STAGE S6.sources OK`: per source file, the row lines present and the file's line count as recorded: 13 of 24, 18 of 24, 1 of 1, 5 of 9, 3 of 4, 3 of 4, 4 of 4, 4 of 4, 4 of 4, 26 of 34, 19 of 28, 24 of 31, 11 of 16 and 11 of 16. · `S6.fill`: `ok body built: 17602 bytes, 148 lines, sha256 7fa2b9478e3e4e04acda44e99d799976242fd5ac849d67d1653bb3a17c4217f5`, `ok 12 placeholders filled, none left, no value unused` and `STAGE S6.fill OK`. The values filled:",
              "hash": "d605e7475d62"
            }
          },
          {
            "text": "The posted text states what the exit tests proved and the four things they cannot prove, each feed read's validity, each acceptance criterion's outcome and the departures from #2's body; the body's checks found the six repositories in its first table and the four statements, and #2's body was not edited.",
            "state": "as-planned",
            "ref": "final-implementation.md#36-the-report-s6",
            "excerpt": {
              "ref": "final-implementation.md#36-the-report-s6",
              "heading": "3.6 The report (`S6`)",
              "paragraph": "`S6.sources`: 14 `ok` lines and `STAGE S6.sources OK`: per source file, the row lines present and the file's line count as recorded: 13 of 24, 18 of 24, 1 of 1, 5 of 9, 3 of 4, 3 of 4, 4 of 4, 4 of 4, 4 of 4, 26 of 34, 19 of 28, 24 of 31, 11 of 16 and 11 of 16. · `S6.fill`: `ok body built: 17602 bytes, 148 lines, sha256 7fa2b9478e3e4e04acda44e99d799976242fd5ac849d67d1653bb3a17c4217f5`, `ok 12 placeholders filled, none left, no value unused` and `STAGE S6.fill OK`. The values filled:",
              "hash": "d605e7475d62"
            }
          },
          {
            "text": "After the workspace's deletion and before it was posted, the body passed the four document checks from the tools copy, the finding tool, the checks for a hexadecimal run and a drive-letter path, and its shape checks; the finding tool's output line is worded otherwise than the plan's expected text.",
            "state": "amended",
            "ref": "final-implementation.md#5-deviations-from-the-plan",
            "excerpt": {
              "ref": "final-implementation.md#5-deviations-from-the-plan",
              "heading": "5. Deviations from the plan",
              "paragraph": "Each deviation names the section of `plan.md` it departs from, why, and what that part of the plan rested on.",
              "hash": "c2e96b5938d0"
            }
          },
          {
            "text": "One comment request was sent, on its first attempt, and posted the body once; read back, the comment is the one on #2 that begins with the title line, the newest, and equal to the body by sha256.",
            "state": "as-planned",
            "ref": "final-implementation.md#36-the-report-s6",
            "excerpt": {
              "ref": "final-implementation.md#36-the-report-s6",
              "heading": "3.6 The report (`S6`)",
              "paragraph": "`S6.sources`: 14 `ok` lines and `STAGE S6.sources OK`: per source file, the row lines present and the file's line count as recorded: 13 of 24, 18 of 24, 1 of 1, 5 of 9, 3 of 4, 3 of 4, 4 of 4, 4 of 4, 4 of 4, 26 of 34, 19 of 28, 24 of 31, 11 of 16 and 11 of 16. · `S6.fill`: `ok body built: 17602 bytes, 148 lines, sha256 7fa2b9478e3e4e04acda44e99d799976242fd5ac849d67d1653bb3a17c4217f5`, `ok 12 placeholders filled, none left, no value unused` and `STAGE S6.fill OK`. The values filled:",
              "hash": "d605e7475d62"
            }
          },
          {
            "text": "#2's closing follows the landing. Readiness recorded the closing's section as not given, and its allow line is not known to be placed, so the owner closes #2 as completed by hand, as the plan's grant provides, unless both are given first and one guarded request closes it.",
            "state": "as-planned",
            "ref": "final-implementation.md#2-acceptance",
            "excerpt": {
              "ref": "final-implementation.md#2-acceptance",
              "heading": "2. Acceptance",
              "paragraph": "The plan's goals are met as §1 shows, with two that follow the landing: #2's closing (goal 8) and, of goal 9, the data folder's final list. Goal 11 holds: no version moves and the landing carries documents and generated boards only.",
              "hash": "03ab1809d382"
            }
          }
        ],
        "changes": [
          {
            "what": "The finding tool's output line in the body's checks adds what it read",
            "why": "The pinned `report.sh` prints `ok    the finding tool finds nothing in the body (exit status; find lines 0)` where the plan's expected text ends at \"in the body\". The check compared the tool's exit status with 0 and passed; only the label's wording differs.",
            "when": "S6 · S6.checks",
            "ref": "final-implementation.md#5-deviations-from-the-plan"
          }
        ]
      }
    },
    {
      "id": "follow-ups",
      "group": "Follow-ups",
      "name": "The phase's follow-ups, confirmed and recorded in the consequences",
      "system": "residual-exposure",
      "where": "the phase's `consequences.md` §6 · the units' consequences",
      "gap": {
        "kind": "missing",
        "summary": "The phase's follow-ups are recorded unit by unit, and none is yet confirmed for the phase as a whole. The units' consequences leave the two rehearsal repositories private and archived, their deletion needing a scope the phase does not use; no deferred object deletion; the one default-rule finding, in a kept KotlinBottools document, settled by the scoped allowlist table, and none recorded for GKB2, GKB, BotTools or either private repository; no machine-local path in an issue text; and the token rule's record still to be confirmed absent.",
        "evidence": [
          "`../architecture.md:1435` — unit 8 confirms the follow-ups: the rehearsal repositories, the deferred step if any, any token-rule gap and any default-rule findings",
          "`../consequences.md:323` — the rehearsal repositories: deleting them needs the `delete_repo` scope, which the phase neither has nor uses",
          "`../23-kotlinbottools-rewrite-and-swap/consequences.md:141` — there is no deferred step",
          "`../21-preparation/consequences.md:164` — this unit confirms that no token-rule gap record appeared and that each kept-findings count still reads zero",
          "`../consequences.md:192` — the one allowlist table, scoped to one default rule, one research document of KotlinBottools and one exact text",
          "`../26-gkb2-gkb-rewrite/consequences.md:148` — no default-rule finding was recorded in GKB2 or GKB",
          "`../27-rewrite-bottools-and-the-private-repositories/40-rewrites/consequences.md:197` — no default-rule finding arose for BotTools or either private repository",
          "`../consequences.md:344` — the publication unit's gate counted no machine-local path in an issue text"
        ],
        "source": "../architecture.md §15; ../consequences.md §6; the units' consequences §4 to §6",
        "link": "../consequences.md#6-follow-ups"
      },
      "options": [
        {
          "id": "confirm-and-record",
          "name": "Each follow-up confirmed from the units' records and recorded in the consequences",
          "verdict": "accepted",
          "why": "The phase's design leaves each of them to this unit to confirm, and the units' consequences already say what each unit found.",
          "source": "../architecture.md §15 unit 8; ../consequences.md §6",
          "link": "../architecture.md#15-decomposition"
        },
        {
          "id": "delete-rehearsal-repositories",
          "name": "Delete the two rehearsal repositories within the phase",
          "verdict": "declined",
          "why": "No repository is deleted in the phase: the two rehearsal repositories remain private and archived, and deleting them needs the `delete_repo` scope, which the phase neither has nor uses.",
          "source": "../architecture.md §4; ../consequences.md §6",
          "link": "../architecture.md#4-non-goals"
        },
        {
          "id": "file-issues",
          "name": "File an issue for each open follow-up",
          "verdict": "declined",
          "why": "No issue is filed: every follow-up is recorded in this unit's consequences with who carries it out.",
          "source": "plan.md Non-goals",
          "link": "plan.md#non-goals"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Each follow-up of the phase is read on GitHub and in the records, and recorded in this unit's consequences with who carries it out.",
            "ref": "plan.md#the-follow-ups",
            "excerpt": {
              "ref": "plan.md#the-follow-ups",
              "heading": "The follow-ups",
              "paragraph": "`S2.read` (`follow-ups.sh`) reads each follow-up of the phase from GitHub or from the data folder's records, prints one `ok` or `RECORD` line for it, and writes nothing but its console output (kept in `out\\S2.txt`). This unit's `consequences.md` is then written from that record. The follow-ups, their expected state and the one who carries each out:",
              "hash": "7e29b8072348"
            }
          },
          {
            "text": "The project's planning-state note on this machine is updated with the phase's four facts at the run's close, and is never committed.",
            "ref": "plan.md#the-follow-ups",
            "excerpt": {
              "ref": "plan.md#the-follow-ups",
              "heading": "The follow-ups",
              "paragraph": "`S2.read` (`follow-ups.sh`) reads each follow-up of the phase from GitHub or from the data folder's records, prints one `ok` or `RECORD` line for it, and writes nothing but its console output (kept in `out\\S2.txt`). This unit's `consequences.md` is then written from that record. The follow-ups, their expected state and the one who carries each out:",
              "hash": "7e29b8072348"
            }
          },
          {
            "text": "The committed CI files' text follow-ups and the missing compiled-cache ignore pattern stay open, now unblocked, for a later change.",
            "ref": "plan.md#the-follow-ups",
            "excerpt": {
              "ref": "plan.md#the-follow-ups",
              "heading": "The follow-ups",
              "paragraph": "`S2.read` (`follow-ups.sh`) reads each follow-up of the phase from GitHub or from the data folder's records, prints one `ok` or `RECORD` line for it, and writes nothing but its console output (kept in `out\\S2.txt`). This unit's `consequences.md` is then written from that record. The follow-ups, their expected state and the one who carries each out:",
              "hash": "7e29b8072348"
            }
          },
          {
            "text": "No issue is filed and no issue body is edited.",
            "ref": "plan.md#non-goals",
            "excerpt": {
              "ref": "plan.md#non-goals",
              "heading": "Non-goals",
              "paragraph": "No removal of what GitHub still serves of the old histories. It stays in place, measured, reported and never claimed removed: BotTools' and GKB2's pull-request refs (`refs/pull/2/head` and `refs/pull/3/head`; `refs/pull/6/head`) and every old object served by id in the five force-pushed repositories. No GitHub Support ticket is filed, and no repository is deleted: not the legacy repository, not the two rehearsal repositories (their deletion needs the `delete_repo` scope the token lacks, and is the owner's if they are unwanted). · No issue is filed. Every follow-up is recorded in this unit's …",
              "hash": "2d4c863e92e8"
            }
          }
        ],
        "defense": "The phase's design leaves each follow-up to its last unit to confirm. The read writes nothing but its console output, a value that differs from the plan's reading is recorded rather than a stop, and the consequences are written from that record, each follow-up with who carries it out.",
        "steps": [
          {
            "id": "S2.read",
            "what": "Each follow-up read on GitHub and in the data folder's records by `follow-ups.sh`, read only.",
            "check": "35 `ok` lines, a differing value as a `RECORD` line, and `STAGE S2.read OK`",
            "link": "plan.md#s2--the-follow-ups-read"
          },
          {
            "id": "consequences",
            "what": "This unit's `consequences.md` written from that record, each follow-up with who carries it out.",
            "check": "the landing's document checks pass over it before it is committed",
            "link": "plan.md#the-follow-ups"
          },
          {
            "id": "A.note",
            "what": "The project's planning-state note on this machine updated with the phase's four facts, after the closing of #2.",
            "check": "given in the run's own report; never committed",
            "link": "plan.md#after-the-landing-the-closing-of-2"
          }
        ],
        "tests": [
          "integration — `S2.read` against the real GitHub and the data folder's records"
        ],
        "risks": [
          "GitHub's answers at the read differ from those read for the plan: the value read is recorded as a `RECORD` line and carried into the consequences as read; none stops a step (A14)",
          "A read that cannot be made stops the step; it runs again once, and a second failure hands back"
        ],
        "source": "plan.md The follow-ups; S2 — The follow-ups read",
        "link": "plan.md#the-follow-ups"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "changes": [
          {
            "what": "The follow-ups read prints 34 `ok` lines, not the 35 its check names",
            "why": "The pinned `follow-ups.sh` prints one line per follow-up it reads, 34 in all, and the plan's own list of what those lines are also comes to 34. Every line read as expected, with no `RECORD` line, and the step ended `STAGE S2.read OK` with status 0, its pass; the 35 of the plan's expected text is a miscount.",
            "when": "S2 · S2.read",
            "ref": "final-implementation.md#5-deviations-from-the-plan",
            "link": "../consequences.md#6-follow-ups"
          },
          {
            "what": "The follow-ups' output is `out\\S2.read.txt`, not `out\\S2.txt`",
            "why": "The run's helper keeps each step's output under the step's id, and the step's id is `S2.read`; the consequences are written from that file.",
            "when": "S2 · S2.read",
            "ref": "final-implementation.md#5-deviations-from-the-plan"
          }
        ],
        "statements": [
          {
            "text": "Every follow-up of the phase was read on GitHub and in the records, 34 reads each at the value the plan's table expects with no `RECORD` line, and this unit's consequences record each one with who carries it out: confirmed closed, after the landing, open or standing.",
            "state": "amended",
            "ref": "final-implementation.md#32-the-data-folder-s1-and-the-follow-ups-s2",
            "excerpt": {
              "ref": "final-implementation.md#32-the-data-folder-s1-and-the-follow-ups-s2",
              "heading": "3.2 The data folder (`S1`) and the follow-ups (`S2`)",
              "paragraph": "`S1.lists`: 3 `ok` lines, `ok 47 of 47 lists equal their line counts and verify from their bases (0 backup lists skipped: their subject is deleted)` among them, and `STAGE S1.lists OK`. · `S1.copy`: 5 `ok` lines and `STAGE S1.copy OK`: `COPY-VERIFIED` present and empty; each of the three copies equal to its recorded blob ids with no other file; 91 files. · `S1.census`: 2 `ok` lines, `ok the census equals the table: 964 files, 620 under a list, 344 under none` and the list over the 344 files (deviation 5), and `STAGE S1.census OK`. `uncovered.sha256` holds 344 lines. · `S1.mark`: `ok marker S1 …",
              "hash": "6656ba0c8c91"
            }
          },
          {
            "text": "The planning-state note follows the landing: the run updates it with the phase's four facts after #2's closing, a local note never committed.",
            "state": "as-planned",
            "ref": "final-implementation.md#1-what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#1-what-was-built",
              "heading": "1. What was built",
              "paragraph": "The report on #2. One comment, #issuecomment-6932942675, created at 23:49:00Z by the comment request's first attempt. Its text is the body `S6.fill` built: the five parts of plan, Appendix A joined, 17,602 bytes in 148 lines, with its 12 placeholders filled from the unit's own records. `S6.readback` found it the one comment on #2 that begins with the title line, the newest, and equal to the body (§3.6). Its first table and its filled section are in §4. · The data folder, verified and listed in full. Its 47 checksum lists verified from their bases, the 91 files of the three data copies equal …",
              "hash": "f5d151d770b3"
            }
          },
          {
            "text": "The three committed CI files were read present and `.gitignore` without the `__pycache__/` pattern; their text follow-ups and the pattern stay open, now unblocked, for a later change to those files.",
            "state": "as-planned",
            "ref": "final-implementation.md#32-the-data-folder-s1-and-the-follow-ups-s2",
            "excerpt": {
              "ref": "final-implementation.md#32-the-data-folder-s1-and-the-follow-ups-s2",
              "heading": "3.2 The data folder (`S1`) and the follow-ups (`S2`)",
              "paragraph": "`S1.lists`: 3 `ok` lines, `ok 47 of 47 lists equal their line counts and verify from their bases (0 backup lists skipped: their subject is deleted)` among them, and `STAGE S1.lists OK`. · `S1.copy`: 5 `ok` lines and `STAGE S1.copy OK`: `COPY-VERIFIED` present and empty; each of the three copies equal to its recorded blob ids with no other file; 91 files. · `S1.census`: 2 `ok` lines, `ok the census equals the table: 964 files, 620 under a list, 344 under none` and the list over the 344 files (deviation 5), and `STAGE S1.census OK`. `uncovered.sha256` holds 344 lines. · `S1.mark`: `ok marker S1 …",
              "hash": "6656ba0c8c91"
            }
          },
          {
            "text": "No issue was filed and no issue body edited: nothing was written to GitHub but the report's comment.",
            "state": "as-planned",
            "ref": "final-implementation.md#1-what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#1-what-was-built",
              "heading": "1. What was built",
              "paragraph": "The report on #2. One comment, #issuecomment-6932942675, created at 23:49:00Z by the comment request's first attempt. Its text is the body `S6.fill` built: the five parts of plan, Appendix A joined, 17,602 bytes in 148 lines, with its 12 placeholders filled from the unit's own records. `S6.readback` found it the one comment on #2 that begins with the title line, the newest, and equal to the body (§3.6). Its first table and its filled section are in §4. · The data folder, verified and listed in full. Its 47 checksum lists verified from their bases, the 91 files of the three data copies equal …",
              "hash": "f5d151d770b3"
            }
          }
        ]
      }
    },
    {
      "id": "data-reverify",
      "group": "Cleanup",
      "name": "The data folder re-verified against its checksum lists",
      "system": "cleanup",
      "where": "`BotLegacyData`: the legacy data copies, the manifests and the units' records",
      "gap": {
        "kind": "risk",
        "summary": "The workspace is deleted only after the data folder verifies. The data folder outlives the phase, holding the legacy data, the manifests and every unit's records, each under its checksum list; its copy check runs again at any time without network or mirrors, and once more right before the workspace is deleted.",
        "evidence": [
          "`../architecture.md:760` — the cleanup's first step: the data folder re-verified against its checksum lists",
          "`../research/clone-realignment-and-data-extraction.md:379` — the copy is re-verified without network or mirrors at any later time, and once more immediately before the workspace is deleted",
          "`../consequences.md:140` — the data folder remains after the phase, with the legacy data, the manifests and rewrite records, the run logs and a copy of the tools",
          "`../27-rewrite-bottools-and-the-private-repositories/40-rewrites/consequences.md:127` — every record of the rewrites with its checksum list, for this unit"
        ],
        "source": "../architecture.md §6.7; ../research/clone-realignment-and-data-extraction.md; ../consequences.md §2.5",
        "link": "../architecture.md#67-cleanup"
      },
      "options": [
        {
          "id": "recheck-before-deletion",
          "name": "The data folder re-verified against its checksum lists before anything is deleted, a mismatch stopping the cleanup",
          "verdict": "accepted",
          "why": "It is the cleanup's first step, and the copy's own check is made to run again at any time without network or mirrors.",
          "source": "../architecture.md §6.7, §15 unit 8",
          "link": "../architecture.md#67-cleanup"
        },
        {
          "id": "run-verify-data",
          "name": "Run the preparation unit's `verify_data`",
          "verdict": "declined",
          "why": "It rewrites the data copies' lists, so it is never run; its read-only `recheck_data` is replaced by this unit's own read too.",
          "source": "plan.md Requirements, Rules this unit keeps",
          "link": "plan.md#requirements"
        },
        {
          "id": "rewrite-swap-list",
          "name": "Rewrite the swap list to match its log",
          "verdict": "declined",
          "why": "A list is never rewritten: one record was appended to the log after the list was written, so the list verifies by its rule, and any other mismatch stops the cleanup.",
          "source": "plan.md Current state, The swap list's rule",
          "link": "plan.md#current-state"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Each of the data folder's 47 checksum lists is verified from its own base before anything is deleted, and any mismatch stops the cleanup.",
            "ref": "plan.md#the-data-folders-re-verification",
            "excerpt": {
              "ref": "plan.md#the-data-folders-re-verification",
              "heading": "The data folder's re-verification",
              "paragraph": "`verify-data.sh` reads; the one thing it writes is a list over the files under no list, new in this unit. It never runs `verify_data`.",
              "hash": "222d9b459dc2"
            }
          },
          {
            "text": "The swap list verifies by its rule: its log's first 209 lines hash to the recorded value with exactly one record after them, and the list is never rewritten.",
            "ref": "plan.md#the-data-folders-re-verification",
            "excerpt": {
              "ref": "plan.md#the-data-folders-re-verification",
              "heading": "The data folder's re-verification",
              "paragraph": "`verify-data.sh` reads; the one thing it writes is a list over the files under no list, new in this unit. It never runs `verify_data`.",
              "hash": "222d9b459dc2"
            }
          },
          {
            "text": "The 91 files of the three data copies are checked against their recorded blob ids, with no backup needed.",
            "ref": "plan.md#the-data-folders-re-verification",
            "excerpt": {
              "ref": "plan.md#the-data-folders-re-verification",
              "heading": "The data folder's re-verification",
              "paragraph": "`verify-data.sh` reads; the one thing it writes is a list over the files under no list, new in this unit. It never runs `verify_data`.",
              "hash": "222d9b459dc2"
            }
          },
          {
            "text": "The 344 files under no list get a list of their own, and a final list covers every file of the data folder at the end.",
            "ref": "plan.md#the-data-folders-re-verification",
            "excerpt": {
              "ref": "plan.md#the-data-folders-re-verification",
              "heading": "The data folder's re-verification",
              "paragraph": "`verify-data.sh` reads; the one thing it writes is a list over the files under no list, new in this unit. It never runs `verify_data`.",
              "hash": "222d9b459dc2"
            }
          }
        ],
        "defense": "Once the workspace is gone the data folder is the only home of the records and the three data copies, so it is proved first, by a read that writes one new list only. Every failing list is named in one run, and a stop leaves the cleanup unrun with the data folder as found.",
        "steps": [
          {
            "id": "S1.lists",
            "what": "Each of the 47 checksum lists verified from its base by `verify-data.sh lists`, the swap list by its rule and the 7 backup lists from inside their mirrors.",
            "check": "47 of 47 lists verify, none outside the table, and `STAGE S1.lists OK`",
            "link": "plan.md#s1--the-data-folder-re-verified"
          },
          {
            "id": "S1.copy",
            "what": "The 91 files of the three data copies hashed against the blob ids their records name.",
            "check": "30, 30 and 31 files with 0 mismatches, `COPY-VERIFIED` present and empty, and `STAGE S1.copy OK`",
            "link": "plan.md#s1--the-data-folder-re-verified"
          },
          {
            "id": "S1.census",
            "what": "The data folder's files counted against the plan's table, and the 344 under no list given a list of their own.",
            "check": "964 files, 620 under a list, 344 under none, the new list verifying, and `STAGE S1.census OK`",
            "link": "plan.md#s1--the-data-folder-re-verified"
          },
          {
            "id": "S7.lists",
            "what": "The lists read again at close-out, the 7 backup lists skipped, their subject deleted.",
            "check": "40 of 47 lists verify, the new list verifies, and `STAGE S1.lists OK`",
            "link": "plan.md#s7--close-out"
          },
          {
            "id": "A.final",
            "what": "After the closing of #2, the data folder's final list written over every file of it.",
            "check": "`STAGE A.final OK`; its count and digest given in the run's own report",
            "link": "plan.md#after-the-landing-the-closing-of-2"
          }
        ],
        "tests": [
          "gating — `selftest-1.sh`'s 17 sandbox cases: the lists with the swap rule, the data copy and the census, each stop among them",
          "deterministic — the pure parts of `census.py` inside the sandbox cases",
          "e2e — `S1` and `S7.lists` over the real data folder"
        ],
        "risks": [
          "A list that does not verify or a changed blob id stops the cleanup: nothing is deleted, and the data folder is examined, never repaired by the unit",
          "The swap list's rule is exact: a second appended line or a change to an earlier line stops the unit",
          "A file the plan does not account for stops the census on the folder whose count differs (A16), and so does a write by the readiness steps into the data folder (A11)",
          "The gate's last-run files are under the new list and rewritten by every gate run: a passing run writes the same bytes, and the close-out runs only after the body's checks have passed"
        ],
        "source": "plan.md The data folder's re-verification; S1 — The data folder re-verified; S7 — Close-out",
        "link": "plan.md#the-data-folders-re-verification"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "All 47 checksum lists verified from their bases with 0 differences before anything was deleted, so no mismatch stopped the cleanup; after the deletion 40 verified again, the 7 backup lists skipped as their subject is deleted.",
            "state": "as-planned",
            "ref": "final-implementation.md#32-the-data-folder-s1-and-the-follow-ups-s2",
            "excerpt": {
              "ref": "final-implementation.md#32-the-data-folder-s1-and-the-follow-ups-s2",
              "heading": "3.2 The data folder (`S1`) and the follow-ups (`S2`)",
              "paragraph": "`S1.lists`: 3 `ok` lines, `ok 47 of 47 lists equal their line counts and verify from their bases (0 backup lists skipped: their subject is deleted)` among them, and `STAGE S1.lists OK`. · `S1.copy`: 5 `ok` lines and `STAGE S1.copy OK`: `COPY-VERIFIED` present and empty; each of the three copies equal to its recorded blob ids with no other file; 91 files. · `S1.census`: 2 `ok` lines, `ok the census equals the table: 964 files, 620 under a list, 344 under none` and the list over the 344 files (deviation 5), and `STAGE S1.census OK`. `uncovered.sha256` holds 344 lines. · `S1.mark`: `ok marker S1 …",
              "hash": "6656ba0c8c91"
            }
          },
          {
            "text": "The swap list verified by its rule: its log's first 209 of 210 lines hash to the recorded value, one record having been appended after it, and the list stays as written.",
            "state": "as-planned",
            "ref": "final-implementation.md#4-the-report-as-posted",
            "excerpt": {
              "ref": "final-implementation.md#4-the-report-as-posted",
              "heading": "4. The report as posted",
              "paragraph": "Every section of the comment is the text of plan, Appendix A, its 12 placeholders filled as §3.6 gives them, and `S6.readback` found the comment equal to that body. Its first table, as posted:",
              "hash": "947145bfa26d"
            }
          },
          {
            "text": "The 91 files of the three data copies equal the blob ids their records name, with 0 mismatches and the copies' verified marker present and empty.",
            "state": "as-planned",
            "ref": "final-implementation.md#32-the-data-folder-s1-and-the-follow-ups-s2",
            "excerpt": {
              "ref": "final-implementation.md#32-the-data-folder-s1-and-the-follow-ups-s2",
              "heading": "3.2 The data folder (`S1`) and the follow-ups (`S2`)",
              "paragraph": "`S1.lists`: 3 `ok` lines, `ok 47 of 47 lists equal their line counts and verify from their bases (0 backup lists skipped: their subject is deleted)` among them, and `STAGE S1.lists OK`. · `S1.copy`: 5 `ok` lines and `STAGE S1.copy OK`: `COPY-VERIFIED` present and empty; each of the three copies equal to its recorded blob ids with no other file; 91 files. · `S1.census`: 2 `ok` lines, `ok the census equals the table: 964 files, 620 under a list, 344 under none` and the list over the 344 files (deviation 5), and `STAGE S1.census OK`. `uncovered.sha256` holds 344 lines. · `S1.mark`: `ok marker S1 …",
              "hash": "6656ba0c8c91"
            }
          },
          {
            "text": "The census equalled the plan's table, 964 files with 620 under a list and 344 under none, and the 344 got a list of their own, which verified then and again after the deletion; the census's output line is worded otherwise than the plan's expected text. The final list over every file of the data folder follows the landing: the run writes it last, and its count and digest are in the run's own report, in no committed document.",
            "state": "amended",
            "ref": "final-implementation.md#32-the-data-folder-s1-and-the-follow-ups-s2",
            "excerpt": {
              "ref": "final-implementation.md#32-the-data-folder-s1-and-the-follow-ups-s2",
              "heading": "3.2 The data folder (`S1`) and the follow-ups (`S2`)",
              "paragraph": "`S1.lists`: 3 `ok` lines, `ok 47 of 47 lists equal their line counts and verify from their bases (0 backup lists skipped: their subject is deleted)` among them, and `STAGE S1.lists OK`. · `S1.copy`: 5 `ok` lines and `STAGE S1.copy OK`: `COPY-VERIFIED` present and empty; each of the three copies equal to its recorded blob ids with no other file; 91 files. · `S1.census`: 2 `ok` lines, `ok the census equals the table: 964 files, 620 under a list, 344 under none` and the list over the 344 files (deviation 5), and `STAGE S1.census OK`. `uncovered.sha256` holds 344 lines. · `S1.mark`: `ok marker S1 …",
              "hash": "6656ba0c8c91"
            }
          }
        ],
        "changes": [
          {
            "what": "The census's second output line is labelled otherwise than the plan's expected text",
            "why": "The pinned `verify-data.sh` labels the check of the new list `… holds that many lines and verifies` where the expected text names 344 lines. The check compared the list's 344 lines and its verification status with the expected 344 and 0 and passed; only the label's wording differs.",
            "when": "S1 · S1.census",
            "ref": "final-implementation.md#5-deviations-from-the-plan"
          }
        ]
      }
    },
    {
      "id": "tools-copy",
      "group": "Cleanup",
      "name": "Both tool folders and the stage runner copied into the data folder",
      "system": "cleanup",
      "where": "`BotWS/tools` to `BotLegacyData/run/tools`",
      "gap": {
        "kind": "missing",
        "summary": "The workspace tools live in the workspace, which the cleanup deletes. Only the three files CI needs are also committed; since #27's tools unit there are two tool folders, the GKB2 and GKB unit's and the one for BotTools and the private repositories, beside the stage runner, and the data folder is to receive both.",
        "evidence": [
          "`../architecture.md:433` — the tools are saved in the workspace, and only the three files that CI needs are also committed",
          "`../architecture.md:761` — the workspace tools are copied to the data folder: the copy holds no secrets, and the deferred step needs it",
          "`../architecture.md:408` — at cleanup the data folder's `run/tools/` receives both workspace tool folders",
          "`../27-rewrite-bottools-and-the-private-repositories/39-workspace-tools/consequences.md:134` — this unit copies both tool folders and the stage runner at cleanup"
        ],
        "source": "../architecture.md §5.1, §5.2, §6.7; ../27-rewrite-bottools-and-the-private-repositories/architecture.md §13.4",
        "link": "../27-rewrite-bottools-and-the-private-repositories/architecture.md#134-28s-inputs"
      },
      "options": [
        {
          "id": "copy-both-folders",
          "name": "Both workspace tool folders and the stage runner copied to the data folder's `run/tools`",
          "verdict": "accepted",
          "why": "The copy holds no secrets, and the design keeps it for the deferred step; #27 added a second tool folder beside the first, so both are copied.",
          "source": "../architecture.md §5.1, §6.7; ../27-rewrite-bottools-and-the-private-repositories/architecture.md §13.4",
          "link": "../architecture.md#67-cleanup"
        },
        {
          "id": "checks-from-workspace",
          "name": "Keep running the landing's document checks from the workspace's tool folder",
          "verdict": "declined",
          "why": "They source the workspace's environment, resolve tokens against the untouched backups and write their scratch in the workspace, so they cannot run once it is gone.",
          "source": "plan.md The checks moved off the workspace",
          "link": "plan.md#the-checks-moved-off-the-workspace"
        },
        {
          "id": "kotlinbottools-in-id-arm",
          "name": "KotlinBottools' old ids in the id arm over every pending file",
          "verdict": "declined",
          "why": "The generated boards in the pending set carry its accepted pre-rewrite ids, which the phase design exempts; its ids are checked over the hand-written documents and over the report's body instead.",
          "source": "plan.md The checks moved off the workspace",
          "link": "plan.md#the-checks-moved-off-the-workspace"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The whole workspace tools folder, 139 files with both tool folders and the stage runner, is copied byte for byte into the data folder.",
            "ref": "plan.md#the-tools-copy",
            "excerpt": {
              "ref": "plan.md#the-tools-copy",
              "heading": "The tools copy",
              "paragraph": "`tools-copy.sh` copies `WS\\tools` whole to `DATA\\run\\tools` and proves it three ways.",
              "hash": "530f2b59b713"
            }
          },
          {
            "text": "The copy is proved against a list taken before it, the four pin lists' 88 rows and the stage runner's pin.",
            "ref": "plan.md#the-tools-copy",
            "excerpt": {
              "ref": "plan.md#the-tools-copy",
              "heading": "The tools copy",
              "paragraph": "`tools-copy.sh` copies `WS\\tools` whole to `DATA\\run\\tools` and proves it three ways.",
              "hash": "530f2b59b713"
            }
          },
          {
            "text": "The landing's document checks run from the copy, with the commit maps and manifests as their id sources, proved equal to the backups and to the original checks before the deletion.",
            "ref": "plan.md#the-checks-moved-off-the-workspace",
            "excerpt": {
              "ref": "plan.md#the-checks-moved-off-the-workspace",
              "heading": "The checks moved off the workspace",
              "paragraph": "The landing's document checks are `gdocs.sh ids|paths|gate|scan` of the pinned tool folder. They source `$WS/tools/env.sh`, resolve tokens against the untouched backups (`git rev-list --all` of `WS\\backup\\<repo>.git`) and write their scratch under `WS\\tmp`, so they cannot run once the workspace is gone. `docs-check.sh` is this unit's own script, saved under `DATA\\run\\g28\\bin\\`, that runs the same four checks from the tools copy:",
              "hash": "81cf9bcda295"
            }
          }
        ],
        "defense": "Before the deletion the tools exist twice, byte for byte, and the checks the landing needs run from the copy with the data folder's commit maps and manifests as their id sources, proved equal to the backups and to the original route while both still exist. The pinned tools run from the copy unchanged.",
        "steps": [
          {
            "id": "S3.copy",
            "what": "The source listed, then the workspace tools folder copied whole into the data folder by `tools-copy.sh`.",
            "check": "139 files and 11 folders listed, the copy's place free, and `STAGE S3.copy OK`",
            "link": "plan.md#s3--the-tools-copied"
          },
          {
            "id": "S3.verify",
            "what": "The copy proved three ways: the list taken before it, the four pin lists and the stage runner's pin.",
            "check": "9 `ok` lines over 88 pin rows and `STAGE S3.verify OK`",
            "link": "plan.md#the-tools-copy"
          },
          {
            "id": "S3.census",
            "what": "The copy's census by name and kind recorded.",
            "check": "10 `ok` lines and `STAGE S3.census OK`",
            "link": "plan.md#s3--the-tools-copied"
          },
          {
            "id": "S4.sources",
            "what": "Each commit map's old column proved equal to its backup's commit set, and the manifests' sizes read.",
            "check": "12 `ok` lines with 0 differing lines and `STAGE D.sources OK`",
            "link": "plan.md#s4--the-checks-moved"
          },
          {
            "id": "S4.routes",
            "what": "Both routes of the document checks run over the same pending documents: the originals, then `docs-check.sh` from the copy.",
            "check": "13 `ok` lines, the outputs equal byte for byte, and `STAGE S4.routes OK`; a difference stops the deletion",
            "link": "plan.md#s4--the-checks-moved"
          },
          {
            "id": "D",
            "what": "The landing's five document checks run from the copy over the pending documents before anything is committed.",
            "check": "`D.ids`, `D.kb`, `D.paths`, `D.gate` and `D.scan` pass",
            "link": "plan.md#the-landings-document-checks"
          }
        ],
        "tests": [
          "gating — `S3.verify` against the four pin lists' 88 rows and the runner's pin, and `selftest-2.sh`'s cases of the tools copy and the id-source proof",
          "integration — `selftest-4.sh`'s 14 cases: the moved checks' arms with the real pinned Python tools over a made-up checkout, id sources and legacy copy",
          "e2e — `S4.routes` and the landing's checks over the real pending documents"
        ],
        "risks": [
          "A pinned tool writes into the source between the copy and the deletion: a difference under `__pycache__` is recorded, any other stops the deletion (A4)",
          "The copy differs from the source: `S3.verify` stops and the copy stands unverified and unused; a new copy needs the failed one removed, at the owner's word (A5)",
          "The moved checks read the commit maps and the manifests, not the backups, so their equality is proved before the deletion, while both exist"
        ],
        "source": "plan.md The tools copy; The checks moved off the workspace; S3; S4; The landing's document checks",
        "link": "plan.md#the-tools-copy"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "The workspace tools folder, 139 files in 11 folders counting the root, was copied whole into the data folder, byte for byte, with no file missing or extra.",
            "state": "as-planned",
            "ref": "final-implementation.md#33-the-tools-copy-s3",
            "excerpt": {
              "ref": "final-implementation.md#33-the-tools-copy-s3",
              "heading": "3.3 The tools copy (`S3`)",
              "paragraph": "`S3.list`: `ok the source holds 139 files and 11 folders (the root counted)`; the list `tools-before.sha256` holds 139 lines and `tools-before.dirs` 11. · `S3.copy`: the copy's place free, the folder copied, `STAGE S3.copy OK`. · `S3.verify`: 9 `ok` lines and `STAGE S3.verify OK`: the list taken before the copy verifies over the copy; the same files and folders; the four pin lists' 24, 22, 21 and 21 rows equal the copied files' sizes and sha256s; `g27tools.sums` at its pinned sha256; the stage runner at its pin in the copy's root and in `g26`. · `S3.census`: 10 `ok` lines and `STAGE S3.census …",
              "hash": "70bb41affca0"
            }
          },
          {
            "text": "The copy verified against the list taken before it, every row of the four pin lists (24, 22, 21 and 21, 88 in all) equals the copied file, the stage runner holds its pin in the copy's root and in `g26`, and the copy's census is recorded by name and kind.",
            "state": "as-planned",
            "ref": "final-implementation.md#33-the-tools-copy-s3",
            "excerpt": {
              "ref": "final-implementation.md#33-the-tools-copy-s3",
              "heading": "3.3 The tools copy (`S3`)",
              "paragraph": "`S3.list`: `ok the source holds 139 files and 11 folders (the root counted)`; the list `tools-before.sha256` holds 139 lines and `tools-before.dirs` 11. · `S3.copy`: the copy's place free, the folder copied, `STAGE S3.copy OK`. · `S3.verify`: 9 `ok` lines and `STAGE S3.verify OK`: the list taken before the copy verifies over the copy; the same files and folders; the four pin lists' 24, 22, 21 and 21 rows equal the copied files' sizes and sha256s; `g27tools.sums` at its pinned sha256; the stage runner at its pin in the copy's root and in `g26`. · `S3.census`: 10 `ok` lines and `STAGE S3.census …",
              "hash": "70bb41affca0"
            }
          },
          {
            "text": "Before the deletion, each repository's commit-map old column equalled its untouched backup's commit set with no differing line (87, 32, 11, 16, 11 and 2 ids), the manifests held their recorded sizes, and both routes passed their four arms over the same 19 pending documents with byte-equal outputs; the proof's outputs are kept in a folder the plan does not name. The landing's document checks run from the copy.",
            "state": "amended",
            "ref": "final-implementation.md#34-the-checks-moved-s4",
            "excerpt": {
              "ref": "final-implementation.md#34-the-checks-moved-s4",
              "heading": "3.4 The checks moved (`S4`)",
              "paragraph": "`S4.sources`: 12 `ok` lines and `STAGE D.sources OK`: the commit maps' old columns hold 87, 32, 11, 16, 11 and 2 ids and the manifests 346, 81, 58, 39, 199 and 7,259 blobs (KotlinBottools, GKB2, GKB, BotTools, the first private repository, the second); each old column equals its backup's commit set, with 0 differing lines (deviation 8). · `S4.routes`: 13 `ok` lines and `STAGE S4.routes OK`: the original route's four arms pass, the moved route's four arms pass, the two routes read the same 19 pending documents, and their two id outputs, their paths output and their gate output are equal byte …",
              "hash": "3c42362b9212"
            }
          }
        ],
        "changes": [
          {
            "what": "The id-source proof keeps its outputs in `run\\g28\\docs\\`",
            "why": "`S4.sources` runs the document checks' sources arm without an output folder of its own, so the script wrote its 12 files to its default folder, which the plan's list of records does not name. They hold pre-rewrite ids, so like every record of the folder they are never committed, printed or quoted, and the unit's checksum list covers them.",
            "when": "S4 · S4.sources",
            "ref": "final-implementation.md#5-deviations-from-the-plan",
            "link": "../architecture.md#51-userprofilebotlegacydata--the-data-folder-data-outlives-the-phase"
          }
        ]
      }
    },
    {
      "id": "workspace-deletion",
      "group": "Cleanup",
      "name": "The workspace deleted, and its deletion confirmed",
      "system": "cleanup",
      "where": "`BotWS`: the backups, mirrors, fresh mirrors, reports, fixtures and scratch files",
      "gap": {
        "kind": "risk",
        "summary": "The workspace still holds a copy of everything the rewrite removed. Its untouched backup mirrors, the rewritten and fresh mirrors, the scan reports, the fixtures and the scratch files stay on this machine, under the user profile with its access entries, until the last unit deletes them.",
        "evidence": [
          "`../architecture.md:421` — the untouched backup mirrors: the only readable copy of the old objects",
          "`../architecture.md:1469` — the workspace holds the old objects for as long as the units take, and is deleted by unit 8",
          "`../architecture.md:763` — the workspace is deleted entirely: the backups, mirrors, fresh mirrors, reports, canary, fixture, analysis, lists and scratch files",
          "`../27-rewrite-bottools-and-the-private-repositories/consequences.md:85` — the workspace, deleted by #28, also holds the second tool folder, the three rewritten mirrors with their backups and a fresh mirror of each"
        ],
        "source": "../architecture.md §5.2, §6.7, §16; ../27-rewrite-bottools-and-the-private-repositories/consequences.md §2.2",
        "link": "../architecture.md#67-cleanup"
      },
      "options": [
        {
          "id": "delete-and-confirm",
          "name": "The workspace deleted entirely, and its deletion confirmed",
          "verdict": "accepted",
          "why": "It removes every copy of the old objects, every scan report and every fixture on this machine; afterwards nothing of the phase remains but the data folder, the two realigned clones and the installed package.",
          "source": "../architecture.md §5.2, §6.7",
          "link": "../architecture.md#67-cleanup"
        },
        {
          "id": "keep-removed-files",
          "name": "Keep a copy of what the rewrite removes beyond the legacy data, such as the backup mirrors",
          "verdict": "declined",
          "why": "A non-goal of the phase: nothing the rewrite removes is copied but `BotData.xml` and `guildData/` from their three sources, so the rest exists nowhere once the workspace is deleted.",
          "source": "../architecture.md §4",
          "link": "../architecture.md#4-non-goals"
        }
      ],
      "verdict": {
        "kind": "build",
        "list": "numbered",
        "statements": [
          {
            "text": "The workspace is deleted only after the data folder, the tools copy and the moved checks have each passed in the same run.",
            "ref": "plan.md#the-workspaces-deletion",
            "excerpt": {
              "ref": "plan.md#the-workspaces-deletion",
              "heading": "The workspace's deletion",
              "paragraph": "`delete-ws.sh` is this unit's own script, saved under `DATA\\run\\g28\\bin\\` and pinned by size and sha256; the deletion is its four changing subcommands and the read-only `gone`, typed as the deletion's allow line names them (\"The grant\", item 3).",
              "hash": "3a12b61b8ad3"
            }
          },
          {
            "text": "A rename beside it on its own volume is the lock probe, its outcome read from the two paths, before the renamed folder is removed.",
            "ref": "plan.md#the-workspaces-deletion",
            "excerpt": {
              "ref": "plan.md#the-workspaces-deletion",
              "heading": "The workspace's deletion",
              "paragraph": "`delete-ws.sh` is this unit's own script, saved under `DATA\\run\\g28\\bin\\` and pinned by size and sha256; the deletion is its four changing subcommands and the read-only `gone`, typed as the deletion's allow line names them (\"The grant\", item 3).",
              "hash": "3a12b61b8ad3"
            }
          },
          {
            "text": "Both paths are confirmed absent; a leftover is removed once more and otherwise handed back with its path.",
            "ref": "plan.md#the-workspaces-deletion",
            "excerpt": {
              "ref": "plan.md#the-workspaces-deletion",
              "heading": "The workspace's deletion",
              "paragraph": "`delete-ws.sh` is this unit's own script, saved under `DATA\\run\\g28\\bin\\` and pinned by size and sha256; the deletion is its four changing subcommands and the read-only `gone`, typed as the deletion's allow line names them (\"The grant\", item 3).",
              "hash": "3a12b61b8ad3"
            }
          },
          {
            "text": "The deletion's allow line, with its exact commands, is placed by the owner before the first call.",
            "ref": "plan.md#the-grant",
            "excerpt": {
              "ref": "plan.md#the-grant",
              "heading": "The grant",
              "paragraph": "Asked of the owner at the request service's console before the unit's first call, all together. The report's comment is an ordinary request and needs nothing; the deletion is the run's own local command and needs only its allow line; the closing of #2 needs a section and its allow line.",
              "hash": "dc94b5e8b6aa"
            }
          }
        ],
        "defense": "The deletion is irreversible, so it runs only after everything it could be blamed for losing is proved, behind the unit's own guards. A rename on one volume refuses with no effect while anything inside is open, so it is the lock probe, its outcome read from the two paths, and a stop at any guard leaves the workspace whole. It needs no stop for a person.",
        "steps": [
          {
            "id": "S5.guards",
            "what": "`delete-ws.sh guards`: this run's markers, the recorded path on the data folder's volume, the census with no link of any kind and the 12 top-level folders, and the tools copy read against the source again.",
            "check": "12 `ok` lines and `STAGE S5.guards OK`",
            "link": "plan.md#s5--the-workspace-deleted"
          },
          {
            "id": "S5.rename",
            "what": "The workspace renamed to its fixed sibling name, in up to five tries.",
            "check": "`MOVED-ASIDE` and `STAGE S5.rename OK`",
            "link": "plan.md#the-workspaces-deletion"
          },
          {
            "id": "S5.remove",
            "what": "The renamed folder removed, and a leftover removed once more after a wait.",
            "check": "`WS-DELETED` and `STAGE S5.remove OK`, or after a `LEFTOVER` line `STAGE S5.leftover OK`",
            "link": "plan.md#s5--the-workspace-deleted"
          },
          {
            "id": "S5.gone",
            "what": "Both paths confirmed absent, and the data folder and the checkout read as before.",
            "check": "two `ok` lines and `STAGE S5.gone OK`",
            "link": "plan.md#s5--the-workspace-deleted"
          },
          {
            "id": "grant",
            "what": "The deletion's allow line placed by the owner before the first call, naming the script's pinned digest.",
            "check": "`S0.save`: every script at its pin, `delete-ws.sh`'s the digest the allow line names",
            "link": "plan.md#the-grant"
          }
        ],
        "tests": [
          "gating — `selftest-2.sh`'s deletion cases: each guard and stop, a rename refused by a held-open file, the interrupted state, and a leftover removed once released",
          "integration — `S5.rename`'s lock probe on the real filesystem",
          "nonfunctional — the rename's tries recorded as a reading"
        ],
        "risks": [
          "Something holds a file inside the workspace: the rename refuses with no effect, the retry outlasts a scanner, and the step stops with the workspace whole (A1)",
          "An unknown top-level entry or a link of any kind stops the guards before anything changes, naming its kind (A2, A15)",
          "A leftover remains after the second removal: the unit hands back naming the path and the count, and does not post the report or land while a path remains (A3)",
          "What exists only in the workspace is lost by design: the backup mirrors, the only readable local copy of the old objects, while GitHub's copies and the private legacy repository remain"
        ],
        "source": "plan.md The workspace's deletion; S5 — The workspace deleted; The grant; Risks and edge cases",
        "link": "plan.md#the-workspaces-deletion"
      },
      "asBuilt": {
        "state": "deviated",
        "summary": null,
        "statements": [
          {
            "text": "The workspace was deleted only after the data folder (S1), the tools copy (S3) and the moved checks (S4) had each passed in the same run, and its guards passed on its 10,234 files, 5,966 folders and 791 MB, every source file of the tools equal to its copy.",
            "state": "as-planned",
            "ref": "final-implementation.md#35-the-workspaces-deletion-s5",
            "excerpt": {
              "ref": "final-implementation.md#35-the-workspaces-deletion-s5",
              "heading": "3.5 The workspace's deletion (`S5`)",
              "paragraph": "`guards` (typed, its output kept at 23:37:37Z): 12 `ok` lines and `STAGE S5.guards OK`: the three markers this run's; the recorded path; a folder and not a link; one volume with the data folder and the profile folder; 0 links, hard links and reparse points; the 12 recorded top-level folders; the census, 10,234 files and 5,966 folders, the root counted, 791 MB; every file of the source but its compiled caches equal to the copy's, and no other file in the copy; the compiled caches the same files, with no `RECORD`; the copy verifies against its list; the workspace standing and its rename target …",
              "hash": "13a31b675c43"
            }
          },
          {
            "text": "The workspace was renamed beside itself on its own volume on the first try, the outcome read from the two paths, and the renamed folder then removed with nothing left over; the rename's output also carries the guards' stage line, and the removal's error file exists, empty.",
            "state": "amended",
            "ref": "final-implementation.md#35-the-workspaces-deletion-s5",
            "excerpt": {
              "ref": "final-implementation.md#35-the-workspaces-deletion-s5",
              "heading": "3.5 The workspace's deletion (`S5`)",
              "paragraph": "`guards` (typed, its output kept at 23:37:37Z): 12 `ok` lines and `STAGE S5.guards OK`: the three markers this run's; the recorded path; a folder and not a link; one volume with the data folder and the profile folder; 0 links, hard links and reparse points; the 12 recorded top-level folders; the census, 10,234 files and 5,966 folders, the root counted, 791 MB; every file of the source but its compiled caches equal to the copy's, and no other file in the copy; the compiled caches the same files, with no `RECORD`; the copy verifies against its list; the workspace standing and its rename target …",
              "hash": "13a31b675c43"
            }
          },
          {
            "text": "Both paths read absent, with the data folder and the checkout as before, so no leftover was removed again or handed back.",
            "state": "as-planned",
            "ref": "final-implementation.md#35-the-workspaces-deletion-s5",
            "excerpt": {
              "ref": "final-implementation.md#35-the-workspaces-deletion-s5",
              "heading": "3.5 The workspace's deletion (`S5`)",
              "paragraph": "`guards` (typed, its output kept at 23:37:37Z): 12 `ok` lines and `STAGE S5.guards OK`: the three markers this run's; the recorded path; a folder and not a link; one volume with the data folder and the profile folder; 0 links, hard links and reparse points; the 12 recorded top-level folders; the census, 10,234 files and 5,966 folders, the root counted, 791 MB; every file of the source but its compiled caches equal to the copy's, and no other file in the copy; the compiled caches the same files, with no `RECORD`; the copy verifies against its list; the workspace standing and its rename target …",
              "hash": "13a31b675c43"
            }
          },
          {
            "text": "The deletion ran without the standing allow line: each of its commands was permitted at the moment it ran instead, with the pinned script, the commands, their order and their outputs as the plan gives them. The first removal was refused before it ran and left the moved-aside folder whole; the second ran once permitted. With no line placed, none is left to remove when the unit lands.",
            "state": "deviated",
            "ref": "final-implementation.md#5-deviations-from-the-plan",
            "excerpt": {
              "ref": "final-implementation.md#5-deviations-from-the-plan",
              "heading": "5. Deviations from the plan",
              "paragraph": "Each deviation names the section of `plan.md` it departs from, why, and what that part of the plan rested on.",
              "hash": "c2e96b5938d0"
            }
          }
        ],
        "changes": [
          {
            "what": "The workspace's deletion ran without the standing allow line",
            "why": "The owner permitted each of the deletion's commands at the moment it ran instead of placing the line ahead of the stage. The commands, the pinned script, their order and their outputs are as the plan gives them, and with no line placed none is left to remove at the landing.",
            "when": "S5",
            "ref": "final-implementation.md#5-deviations-from-the-plan",
            "link": "../architecture.md#11-version-control"
          },
          {
            "what": "The rename's output carries the guards' stage line",
            "why": "`rename` runs the guards first, and the guards end with their own stage line, so the output holds `STAGE S5.guards OK` between the guards' lines and the rename's. The step's last line is `STAGE S5.rename OK` with status 0, its pass.",
            "when": "S5 · rename",
            "ref": "final-implementation.md#5-deviations-from-the-plan"
          },
          {
            "what": "The removal's error file exists, empty",
            "why": "The pinned `delete-ws.sh` sends the removal's error stream to `ws-rm-errors.txt` on every `remove`, so the file exists after a removal that met nothing, 0 bytes long, where the plan names it among the files written only when a removal met something; `ws-leftover.txt` was not written.",
            "when": "S5 · remove",
            "ref": "final-implementation.md#5-deviations-from-the-plan"
          }
        ]
      }
    },
    {
      "id": "old-clone-path",
      "group": "Cleanup",
      "name": "The old private repository clone's recorded path confirmed absent",
      "system": "cleanup",
      "where": "`%PROJECTS%/…-old`, the path the clone replacement recorded",
      "gap": {
        "kind": "risk",
        "summary": "The old private repository clone lay outside the workspace, so the workspace's deletion does not reach it. Between its move and its deletion it held every pre-rewrite object of the first private repository; the clone replacement deleted it at its recorded path and left that path for the cleanup to confirm absent, a leftover to be deleted there.",
        "evidence": [
          "`../architecture.md:439` — the old clone is moved aside by a rename on its own volume, not into the workspace",
          "`../architecture.md:771` — the workspace's deletion does not reach the old clone; the cleanup confirms the recorded path absent, and a leftover is deleted at that path",
          "`../architecture.md:1476` — between its move and its deletion the old clone holds every pre-rewrite object of the first private repository",
          "`../27-rewrite-bottools-and-the-private-repositories/42-clone-replacement/consequences.md:225` — the deletion left nothing at the recorded path, which this unit's cleanup confirms absent"
        ],
        "source": "../architecture.md §5.2, §6.7, §16; ../27-rewrite-bottools-and-the-private-repositories/42-clone-replacement/consequences.md §4, §6",
        "link": "../architecture.md#67-cleanup"
      },
      "options": [
        {
          "id": "confirm-path-absent",
          "name": "The recorded path confirmed absent, a leftover deleted at that path",
          "verdict": "accepted",
          "why": "The old clone lay aside on its own volume, outside the workspace, so the cleanup checks the one path the clone replacement recorded.",
          "source": "../architecture.md §6.7",
          "link": "../architecture.md#67-cleanup"
        },
        {
          "id": "old-clone-in-workspace",
          "name": "The old clone moved into the workspace and removed with it",
          "verdict": "declined",
          "why": "The clone and the workspace are on different volumes, so a move into the workspace would be a copy followed by a deletion, not a rename.",
          "source": "../architecture.md §5.2",
          "link": "../architecture.md#5-workspace-and-records-layout"
        },
        {
          "id": "cleanup-deletes-leftover",
          "name": "The cleanup itself deletes a leftover found at the recorded path",
          "verdict": "declined",
          "why": "Its deletion would be a request under a section the owner gives then, and the workspace's deletion never reaches it: a path found present stops the unit and is handed back by name.",
          "source": "plan.md The old clone's recorded path; Non-goals",
          "link": "plan.md#the-old-clones-recorded-path"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The old private repository clone's recorded path is confirmed absent at readiness and again at close-out.",
            "ref": "plan.md#the-old-clones-recorded-path",
            "excerpt": {
              "ref": "plan.md#the-old-clones-recorded-path",
              "heading": "The old clone's recorded path",
              "paragraph": "`DATA\\run\\g42\\clone-moved.txt` holds `moved_to=…-old`, the folder beside the private repository clone the old clone was renamed to and deleted at. The unit reads the recorded value and confirms `%PROJECTS%\\…-old` absent at readiness (`S0.clone`) and again at close-out (`S7.clone`). If the path is present at either, the unit stops and hands back with the path named: its deletion would be a request under a section the owner gives then, and the workspace's deletion never reaches it. `git-filter-repo` stays installed: `S7.package` reads that `git filter-repo --version` prints the recorded prefix …",
              "hash": "f2239666782e"
            }
          },
          {
            "text": "A path found present stops the unit and is handed back by name, never deleted by the cleanup.",
            "ref": "plan.md#the-old-clones-recorded-path",
            "excerpt": {
              "ref": "plan.md#the-old-clones-recorded-path",
              "heading": "The old clone's recorded path",
              "paragraph": "`DATA\\run\\g42\\clone-moved.txt` holds `moved_to=…-old`, the folder beside the private repository clone the old clone was renamed to and deleted at. The unit reads the recorded value and confirms `%PROJECTS%\\…-old` absent at readiness (`S0.clone`) and again at close-out (`S7.clone`). If the path is present at either, the unit stops and hands back with the path named: its deletion would be a request under a section the owner gives then, and the workspace's deletion never reaches it. `git-filter-repo` stays installed: `S7.package` reads that `git filter-repo --version` prints the recorded prefix …",
              "hash": "f2239666782e"
            }
          }
        ],
        "defense": "The old clone lay aside on its own volume, outside the workspace, so the workspace's deletion never reaches it: the unit only reads the one path the clone replacement recorded, at readiness and at close-out, and leaves git-filter-repo installed.",
        "steps": [
          {
            "id": "S0.clone",
            "what": "The recorded folder name read and its path confirmed absent at readiness.",
            "check": "3 `ok` lines and `STAGE S0.clone OK`; a present path is a stop that names it",
            "link": "plan.md#s0--readiness"
          },
          {
            "id": "S7.clone",
            "what": "The same reads again at close-out.",
            "check": "3 `ok` lines and `STAGE S7.clone OK`",
            "link": "plan.md#s7--close-out"
          },
          {
            "id": "S7.package",
            "what": "git-filter-repo read at close-out, still installed.",
            "check": "the version prefix and the module's sha256, and `STAGE S7.package OK`",
            "link": "plan.md#s7--close-out"
          }
        ],
        "tests": [
          "gating — `S0.clone` at readiness, before anything changes",
          "e2e — `S7.clone` and `S7.package` in the real run's close-out"
        ],
        "risks": [
          "The path is present at either read: the unit stops and hands back with the path named, never deleting it",
          "git-filter-repo no longer prints the recorded version at close-out: `S7.package` stops, and nothing is deleted or changed (A13)"
        ],
        "source": "plan.md The old clone's recorded path; S0 — Readiness; S7 — Close-out",
        "link": "plan.md#the-old-clones-recorded-path"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The old private repository clone's recorded path read absent at readiness (S0) and again at the close-out (S7), where the fresh clone still stood and git-filter-repo printed its recorded version, its module holding its recorded sha256.",
            "state": "as-planned"
          },
          {
            "text": "No path was found present, so the unit was never stopped on it and nothing was handed back.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "residual-stays",
      "group": "Left for later",
      "name": "What GitHub still serves of the old histories, measured and left in place",
      "system": "residual-exposure",
      "where": "GitHub: the five force-pushed repositories' old objects by id · GKB2's and BotTools' pull-request refs",
      "gap": {
        "kind": "risk",
        "summary": "GitHub still serves the old objects of the five force-pushed repositories by id. GKB2's and BotTools' pull-request refs also keep old history fetchable, 70 of GKB2's 81 purged blobs and all 39 of BotTools'; for the three public repositories this exposure is not new.",
        "evidence": [
          "`../architecture.md:337` — no Support ticket: the pull-request refs of GKB2 and BotTools and every cached view stay, and the residual is measured instead",
          "`../architecture.md:1470` — not new exposure; measured and reported, never claimed removed",
          "`../26-gkb2-gkb-rewrite/final-implementation.md:44` — 70 of GKB2's 81 manifest blobs stay reachable through its pull-request ref",
          "`../27-rewrite-bottools-and-the-private-repositories/consequences.md:61` — BotTools' pull-request refs keep all 39 purged blobs fetchable"
        ],
        "source": "../architecture.md §4, §16",
        "link": "../architecture.md#4-non-goals"
      },
      "options": [
        {
          "id": "measured-not-removed",
          "name": "Left on GitHub: measured, reported and never claimed removed",
          "verdict": "accepted",
          "why": "For the three public repositories the old history was public before, so the exposure is not new; the report states it in counts, with what cannot be proved.",
          "source": "../architecture.md §16",
          "link": "../architecture.md#16-risks-at-the-systems-level"
        },
        {
          "id": "support-ticket",
          "name": "Ask GitHub Support to remove the old objects and the pull-request refs",
          "verdict": "declined",
          "why": "A non-goal of the phase: no Support ticket is filed for any repository, and the residual is measured instead.",
          "source": "../architecture.md §4",
          "link": "../architecture.md#4-non-goals"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "What GitHub still serves of the old histories stays in place: measured, reported and never claimed removed.",
            "ref": "plan.md#non-goals",
            "excerpt": {
              "ref": "plan.md#non-goals",
              "heading": "Non-goals",
              "paragraph": "No removal of what GitHub still serves of the old histories. It stays in place, measured, reported and never claimed removed: BotTools' and GKB2's pull-request refs (`refs/pull/2/head` and `refs/pull/3/head`; `refs/pull/6/head`) and every old object served by id in the five force-pushed repositories. No GitHub Support ticket is filed, and no repository is deleted: not the legacy repository, not the two rehearsal repositories (their deletion needs the `delete_repo` scope the token lacks, and is the owner's if they are unwanted). · No issue is filed. Every follow-up is recorded in this unit's …",
              "hash": "2d4c863e92e8"
            }
          },
          {
            "text": "No GitHub Support ticket is filed and no repository is deleted.",
            "ref": "plan.md#non-goals",
            "excerpt": {
              "ref": "plan.md#non-goals",
              "heading": "Non-goals",
              "paragraph": "No removal of what GitHub still serves of the old histories. It stays in place, measured, reported and never claimed removed: BotTools' and GKB2's pull-request refs (`refs/pull/2/head` and `refs/pull/3/head`; `refs/pull/6/head`) and every old object served by id in the five force-pushed repositories. No GitHub Support ticket is filed, and no repository is deleted: not the legacy repository, not the two rehearsal repositories (their deletion needs the `delete_repo` scope the token lacks, and is the owner's if they are unwanted). · No issue is filed. Every follow-up is recorded in this unit's …",
              "hash": "2d4c863e92e8"
            }
          }
        ],
        "defense": "For the three public repositories the old history was public before, so the exposure is not new; the phase removes nothing GitHub serves and files no Support ticket, and the report states the residual in counts with what the probes cannot prove.",
        "risks": [
          "What the probes cannot prove stays unproved: that GitHub has dropped the old objects, that cached views are gone, that no third-party copy exists, or that secret scanning examined the old objects; the report says so"
        ],
        "source": "plan.md Non-goals; consequences.md §5",
        "link": "plan.md#non-goals"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "Nothing GitHub serves of the old histories was removed: every old object of the five force-pushed repositories stays served by id, GKB2's and BotTools' pull-request refs keep their old history fetchable, and the report states it without claiming any of it removed.",
            "state": "as-planned",
            "ref": "final-implementation.md#1-what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#1-what-was-built",
              "heading": "1. What was built",
              "paragraph": "The report on #2. One comment, #issuecomment-6932942675, created at 23:49:00Z by the comment request's first attempt. Its text is the body `S6.fill` built: the five parts of plan, Appendix A joined, 17,602 bytes in 148 lines, with its 12 placeholders filled from the unit's own records. `S6.readback` found it the one comment on #2 that begins with the title line, the newest, and equal to the body (§3.6). Its first table and its filled section are in §4. · The data folder, verified and listed in full. Its 47 checksum lists verified from their bases, the 91 files of the three data copies equal …",
              "hash": "f5d151d770b3"
            }
          },
          {
            "text": "No GitHub Support ticket was filed and no repository was deleted: nothing was written to GitHub but the report's comment.",
            "state": "as-planned",
            "ref": "final-implementation.md#1-what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#1-what-was-built",
              "heading": "1. What was built",
              "paragraph": "The report on #2. One comment, #issuecomment-6932942675, created at 23:49:00Z by the comment request's first attempt. Its text is the body `S6.fill` built: the five parts of plan, Appendix A joined, 17,602 bytes in 148 lines, with its 12 placeholders filled from the unit's own records. `S6.readback` found it the one comment on #2 that begins with the title line, the newest, and equal to the body (§3.6). Its first table and its filled section are in §4. · The data folder, verified and listed in full. Its 47 checksum lists verified from their bases, the 91 files of the three data copies equal …",
              "hash": "f5d151d770b3"
            }
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "As built, no module is published and no version moves: the landing carries documents and generated boards only. On GitHub the residual-exposure report was posted on #2 as one comment, and #2 is closed as completed after the landing, by the owner by hand unless its section and allow line are given first. On this machine the workspace was deleted, and the data folder gained the tools copy, the unit's records and a list over the files that were under no list, with the final list over every file written after the landing; no allow line was placed for the deletion (`consequences.md` §1 to §3; the known gaps in §5, the follow-ups in §6).",
    "none": null,
    "release": {
      "bump": "none",
      "version": null,
      "note": "no module is published and no version moves",
      "nothingPublished": true
    },
    "downstream": [
      {
        "who": "#2 on KotlinBottools' tracker: the report",
        "kind": "repository",
        "system": "residual-exposure",
        "effect": "additive",
        "summary": "The residual-exposure report posted as one comment, public with the repository, in counts, statuses and times only, with links to the units' as-built records; #2's body stays as it is, the report's last section stating where the phase departed from it.",
        "link": "consequences.md#21-github"
      },
      {
        "who": "#2 on KotlinBottools' tracker: its closing",
        "kind": "repository",
        "system": null,
        "effect": "behaviour",
        "summary": "Closed as completed after this unit's landing. The section for its closing was recorded as not given, so the owner closes it by hand, unless the owner gives the section and places its allow line first, when one guarded request closes it; #1 shows its sub-issue closed and is not edited.",
        "link": "consequences.md#21-github"
      },
      {
        "who": "#3 (Phase 1), #16 (Phase 17) and MagicBot#2 (Phase 13)",
        "kind": "repository",
        "system": null,
        "effect": "behaviour",
        "summary": "They no longer wait on an open #2; their other blocking links stand.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "What GitHub still serves of the old histories",
        "kind": "repository",
        "system": "residual-exposure",
        "effect": "none",
        "summary": "Nothing is removed: every old object of the five force-pushed repositories stays served by id, and GKB2's and BotTools' pull-request refs keep their old history fetchable. No Support ticket is filed and no repository is deleted.",
        "link": "consequences.md#21-github"
      },
      {
        "who": "The workspace on this machine",
        "kind": "operator",
        "system": "cleanup",
        "effect": "behaviour",
        "summary": "Deleted entirely after a rename beside itself on its own volume, the lock probe, which went through on its first try. Its census just before the deletion: 10,234 files in 5,966 folders, the root counted, 791 MB: the untouched backup mirrors, the rewrite and fresh mirrors, the scan reports, the canary, the fixtures, every unit's scratch and the pinned tool folders. Both paths read absent afterwards, with no entry left over, and no copy of the old objects remains on this machine.",
        "link": "consequences.md#22-this-machine"
      },
      {
        "who": "The data folder",
        "kind": "operator",
        "system": "cleanup",
        "effect": "additive",
        "summary": "It gains the tools copy (139 files, byte for byte), the unit's records with a list over the 344 files that were under no list, the after-landing records with the final list over every file, and the gate's two corpus argument files. The earlier records are read and never written, and the swap list stays as written.",
        "link": "consequences.md#22-this-machine"
      },
      {
        "who": "git-filter-repo and the private repository clone",
        "kind": "operator",
        "system": "cleanup",
        "effect": "none",
        "summary": "Unchanged: git-filter-repo 2.47.0 stays installed, and the private repository clone's four carried files are read against their list; gitleaks then lives only in the tools copy.",
        "link": "consequences.md#22-this-machine"
      },
      {
        "who": "The project's planning-state note",
        "kind": "operator",
        "system": null,
        "effect": "additive",
        "summary": "Updated at the run's close with the phase's four facts; local, never committed.",
        "link": "consequences.md#22-this-machine"
      },
      {
        "who": "The request service",
        "kind": "operator",
        "system": null,
        "effect": "additive",
        "summary": "No allow line was placed for the workspace's deletion: the owner permitted each of its commands as it ran, so none is left to remove. The section for #2's closing was recorded as not given and the closing's allow line is not known to be placed; both stay the owner's to give before the closing, if #2 is to be closed by request.",
        "link": "consequences.md#22-this-machine"
      },
      {
        "who": "KotlinBottools' documents and boards",
        "kind": "repository",
        "system": null,
        "effect": "additive",
        "summary": "This folder's plan, consequences and as-built record, the committed home of the posted report's table; the phase consequences' §4 lines and dated notes in §5 and §6; dated callouts on the phase design where the build changes what it describes; the regenerated boards. No README change and no changelog entry.",
        "link": "consequences.md#23-documents-and-generated-boards"
      }
    ],
    "adaptation": [
      {
        "who": "The owner",
        "system": null,
        "need": "required",
        "summary": "#2's closing after the landing: by hand, or by one guarded request if the owner first gives the section for it and places its allow line, then removing the line and moving the section to history once #2 is closed. The open follow-ups are the owner's: the rehearsal repositories, the credentials' rotation, the planning branch's traces, #47 and the older data copies.",
        "link": "consequences.md#6-follow-ups"
      },
      {
        "who": "A later document checked against the phase's old ids",
        "system": "cleanup",
        "need": "optional",
        "summary": "It takes the moved checks' route from the tools copy, the commit maps and the manifests serving as the id sources.",
        "link": "consequences.md#3-adoption"
      },
      {
        "who": "A later check of the data folder",
        "system": "cleanup",
        "need": "optional",
        "summary": "It starts from the list over every file of the data folder, for example before the older data copies are deleted.",
        "link": "consequences.md#3-adoption"
      },
      {
        "who": "KotlinBottools' code, build and published surface",
        "system": null,
        "need": "none",
        "summary": "Nothing adopts anything from this unit.",
        "link": "consequences.md#3-adoption"
      }
    ],
    "api": [],
    "conversion": [],
    "source": "consequences.md §1 to §6, reconciled with the build; final-implementation.md",
    "link": "consequences.md",
    "changes": [
      {
        "entry": "downstream.1",
        "what": "#2's closing falls to the owner by hand",
        "why": "Readiness recorded the section for the closing as not given, and the closing's allow line, which the unit cannot read, is not known to be placed; the plan's grant has the owner close #2 by hand in that case, unless both are given first.",
        "when": "S0 · S0.grant",
        "ref": "final-implementation.md#2-acceptance"
      },
      {
        "entry": "downstream.8",
        "what": "No allow line for the deletion, and the closing's section not given",
        "why": "The owner permitted each of the deletion's commands as it ran instead of placing its line, so none is left to remove; readiness recorded the closing's section as not given, and its allow line is not known to be placed.",
        "when": "S0 · S5",
        "ref": "final-implementation.md#5-deviations-from-the-plan"
      },
      {
        "entry": "adaptation.0",
        "what": "The owner's part moves to the closing alone",
        "why": "No allow line was placed for the deletion, whose commands the owner permitted as they ran, and the closing's section was recorded as not given; what is left to the owner is #2's closing, by hand unless the section and its line are given first, and their removal once #2 is closed when they are.",
        "when": "S0 · S5",
        "ref": "final-implementation.md#5-deviations-from-the-plan"
      },
      {
        "entry": "downstream.4",
        "what": "The workspace held 10,234 files in 5,966 folders, the root counted, 791 MB, at its deletion, where the plan read 10,195 files in 5,955 folders, 787 MB",
        "why": "The plan's figures are its reading of the workspace when it was written; the deletion's guards recorded the census just before the rename, and the posted report states that census.",
        "when": "S5",
        "ref": "final-implementation.md#35-the-workspaces-deletion-s5"
      }
    ]
  },
  "tests": {
    "base": "0532880",
    "updated": "2026-11-17T00:40:17Z",
    "added": [],
    "amended": [],
    "relevant": [
      {
        "class": "the workspace tools' quick gate",
        "module": "workspace tools",
        "testSet": "deterministic",
        "tests": 63,
        "result": {
          "state": "passed",
          "passed": 63,
          "failed": 0,
          "skipped": 0,
          "at": "2026-11-16T23:25:19Z"
        }
      },
      {
        "class": "the data folder's checksum lists, blob ids and census",
        "module": "data folder",
        "testSet": "e2e",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "at": "2026-11-16T23:26:02Z"
        }
      },
      {
        "class": "the follow-ups read on GitHub and in the records",
        "module": "data folder and GitHub",
        "testSet": "integration",
        "tests": 34,
        "result": {
          "state": "passed",
          "passed": 34,
          "failed": 0,
          "skipped": 0,
          "at": "2026-11-16T23:26:36Z"
        }
      },
      {
        "class": "the tools copy against its list, the four pin lists and the runner's pin",
        "module": "tools copy",
        "testSet": "gating",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "at": "2026-11-16T23:27:33Z"
        }
      },
      {
        "class": "the id-source proof against the backups",
        "module": "tools copy",
        "testSet": "integration",
        "tests": 12,
        "result": {
          "state": "passed",
          "passed": 12,
          "failed": 0,
          "skipped": 0,
          "at": "2026-11-16T23:28:19Z"
        }
      },
      {
        "class": "both routes of the document checks over the same documents",
        "module": "tools copy",
        "testSet": "integration",
        "tests": 13,
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "at": "2026-11-16T23:28:19Z"
        }
      },
      {
        "class": "the report's source lines, fill and checks",
        "module": "report",
        "testSet": "nonfunctional",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "at": "2026-11-16T23:50:06Z"
        }
      },
      {
        "class": "the report read back from GitHub",
        "module": "report",
        "testSet": "e2e",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "at": "2026-11-16T23:50:06Z"
        }
      },
      {
        "class": "the close-out reads of the old clone's path, the package and the lists",
        "module": "data folder",
        "testSet": "e2e",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "at": "2026-11-16T23:50:59Z"
        }
      },
      {
        "class": "the output rule over the step outputs, the body, the reply and the request",
        "module": "data folder",
        "testSet": "nonfunctional",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "at": "2026-11-16T23:50:59Z"
        }
      },
      {
        "class": "the unit's checksum list",
        "module": "data folder",
        "testSet": "gating",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "at": "2026-11-16T23:50:59Z"
        }
      },
      {
        "class": "selftest-1.sh",
        "module": "g28",
        "testSet": "component",
        "tests": 17,
        "result": {
          "state": "passed",
          "passed": 17,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-11-17T00:40:17Z"
        }
      },
      {
        "class": "selftest-2.sh",
        "module": "g28",
        "testSet": "component",
        "tests": 24,
        "result": {
          "state": "passed",
          "passed": 24,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-11-17T00:40:17Z"
        }
      },
      {
        "class": "selftest-3.sh",
        "module": "g28",
        "testSet": "component",
        "tests": 22,
        "result": {
          "state": "passed",
          "passed": 22,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-11-17T00:40:17Z"
        }
      },
      {
        "class": "selftest-4.sh",
        "module": "g28",
        "testSet": "integration",
        "tests": 16,
        "result": {
          "state": "passed",
          "passed": 16,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-11-17T00:40:17Z"
        }
      }
    ]
  },
  "roadmap": {
    "issue": 2,
    "title": "Phase 0 — History rewrite: purge secrets and data from the six bot repositories",
    "asOf": "2026-11-16",
    "items": [
      {
        "issue": 21,
        "title": "Phase 0 · 1 — Preparation: pinned tools, workspace, backup mirrors, legacy data copy and manifests",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 22,
        "title": "Phase 0 · 2 — Transfer rehearsal on two throwaway repositories",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 23,
        "title": "Phase 0 · 3 — KotlinBottools: rewrite with path scrub, fresh repository, number-preserving swap and clone realignment",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 24,
        "title": "Phase 0 · 4 — KotlinBottools repository hygiene: .gitignore, gitleaks configuration and CI, README and CHANGELOG",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 25,
        "title": "Phase 0 · 5 — Make KotlinBottools public with secret scanning and push protection",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 26,
        "title": "Phase 0 · 6 — Rewrite GKB2 and GKB",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 27,
        "title": "Phase 0 · 7 — Rewrite BotTools and the private repositories, and replace the private repository clone",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 28,
        "title": "Phase 0 · 8 — Residual-exposure report and workspace cleanup",
        "state": "OPEN"
      }
    ]
  },
  "followUps": [],
  "documents": [],
  "notes": {
    "corrections": [
      {
        "what": "The as-built record's deviations were referenced as final-implementation.md#deviations, a heading the record does not hold; the reference now reads final-implementation.md#5-deviations-from-the-plan, its section 5, on the workspace deletion's fourth as-built statement and on the follow-ups' recorded change.",
        "when": "2026-11-17"
      },
      {
        "what": "The workspace deletion's recorded change referenced final-implementation.md#deviations, a heading the record does not hold; it now reads final-implementation.md#5-deviations-from-the-plan, as the row's fourth as-built statement and the follow-ups' recorded change already did.",
        "when": "2026-11-17"
      }
    ]
  },
  "issueBoards": {
    "1": "../../dashboard.html",
    "3": "../../3-phase-1-build-skeleton/dashboard.html",
    "21": "../21-preparation/dashboard.html",
    "22": "../22-transfer-rehearsal/dashboard.html",
    "23": "../23-kotlinbottools-rewrite-and-swap/dashboard.html",
    "24": "../24-repository-hygiene/dashboard.html",
    "25": "../25-kotlinbottools-publish/dashboard.html",
    "26": "../26-gkb2-gkb-rewrite/dashboard.html",
    "27": "../27-rewrite-bottools-and-the-private-repositories/dashboard.html"
  },
  "links": {
    "workBoard": "../../../index.html",
    "repoBoard": "../../../../dashboards/index.html"
  }
}
);
