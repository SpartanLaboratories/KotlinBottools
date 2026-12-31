/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/KotlinBottools",
  "issue": 114,
  "slug": "114-command-access",
  "folder": "docs/plans/1-bottools-consolidation/5-phase-3-command-model/114-command-access",
  "kind": "issue",
  "title": "Access",
  "issueTitle": "Phase 3 · 5 — Who may run a command: the decision, the lock and the grants seam",
  "function": "A command can already say who may run it: `Everyone`, `Manager` or `Administrator`, locked or not. Nothing decides from it: no code compares that access with the person who asks, and no refusal exists. This run adds the one internal decision over a member's server permissions and roles, the lock that no server can loosen, and `AccessGrants`, the one replaceable question, which can only add access. It also adds `Denial`, the refusal as data, and the question of acting on another person's value. Unit 5 of #5, the command model, with the version kept at `1.0.0-SNAPSHOT`.",
  "status": "building",
  "sized": "2026-12-31T06:03:01Z",
  "parent": {
    "issue": 5,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": "feat/issue-114-command-access",
  "baseline": {
    "ref": "main",
    "sha": "573d95927673237a825bdb1b2dfd5b354601c905",
    "date": "2026-12-31"
  },
  "asBuilt": null,
  "systems": [
    {
      "slug": "command-model",
      "name": "Command model",
      "slot": 1,
      "top": "Command model",
      "status": "built",
      "board": "docs/dashboards/command-model/index.html"
    }
  ],
  "wip": {
    "step": "document",
    "since": "2026-12-31T18:27:02Z",
    "updated": "2026-12-31T18:52:44Z",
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
    "current": [
      "built"
    ],
    "questions": [],
    "research": null,
    "interview": [
      {
        "text": "When a plugin's own check refuses a person and the bot uses the library's English default messages, what does the person read?",
        "options": [
          "The refusal's one English sentence, written for that person",
          "A sentence for the person, beside a separate message for the log",
          "One fixed sentence of the library's; the refusal's own text is for the log alone"
        ],
        "answer": "The refusal's one English sentence, written for the person refused; the default messages show it for a kind they do not know.",
        "asked": "2026-12-31T06:25:38Z",
        "answered": "2026-12-31T13:57:47Z"
      },
      {
        "text": "When the lookup of a server's grants fails, is the person told what a person without a grant is told, or that it could not be checked?",
        "options": [
          "The same refusal as without a grant, naming the level needed",
          "A refusal of its own kind, saying it could not be checked and naming the level needed"
        ],
        "answer": "A refusal of its own kind: it says that it could not be checked and names the level needed.",
        "asked": "2026-12-31T06:25:38Z",
        "answered": "2026-12-31T13:57:47Z"
      }
    ],
    "plan": null,
    "stages": [
      {
        "id": "s1",
        "name": "The question to a server's grants",
        "state": "done",
        "rows": [
          "grants-seam"
        ],
        "brief": "What can be replaced is one question, has this server granted this command to this member, and by default the answer is no",
        "kind": "work",
        "steps": [
          {
            "id": "request",
            "name": "what the question carries",
            "state": "done",
            "finished": "2026-12-31T15:11:24Z"
          },
          {
            "id": "grants",
            "name": "the question and its default",
            "state": "done",
            "finished": "2026-12-31T15:11:24Z"
          },
          {
            "id": "tests",
            "name": "copies, equality, the default and an implementation by a lambda",
            "state": "done",
            "finished": "2026-12-31T15:11:24Z"
          }
        ],
        "started": "2026-12-31T15:08:15Z",
        "finished": "2026-12-31T15:12:42Z",
        "report": "A server's grants are asked one question, and the default answer is no. The module's check passes with 1084 tests, and the API dump is unchanged."
      },
      {
        "id": "s2",
        "name": "What a refusal says",
        "state": "done",
        "rows": [
          "the-decision",
          "the-refusal",
          "decision-table",
          "abi-dump-and-version"
        ],
        "brief": "A refusal is a failure with one text for the person refused, and its kinds say what was missing",
        "kind": "work",
        "steps": [
          {
            "id": "level",
            "name": "the Discord permission of each level, read by the registration too",
            "state": "done",
            "finished": "2026-12-31T15:13:08Z"
          },
          {
            "id": "refusal",
            "name": "the open class and its text",
            "state": "done",
            "finished": "2026-12-31T15:13:08Z"
          },
          {
            "id": "kinds",
            "name": "a level, a grant that could not be checked, a server, an own value",
            "state": "done",
            "finished": "2026-12-31T15:13:08Z"
          },
          {
            "id": "dump",
            "name": "the API dump with them",
            "state": "done",
            "finished": "2026-12-31T15:13:12Z"
          },
          {
            "id": "tests",
            "name": "what a refusal carries, and the exact texts",
            "state": "done",
            "finished": "2026-12-31T15:13:30Z"
          }
        ],
        "started": "2026-12-31T15:12:42Z",
        "finished": "2026-12-31T15:14:36Z",
        "report": "A refusal carries one text for the person refused, in four kinds. The registration reads each level's permission from the level. The API dump gains its 24 planned lines, and both modules' checks pass, with 1095 tests in bottools-core."
      },
      {
        "id": "s3",
        "name": "Who may run a command",
        "state": "done",
        "rows": [
          "the-decision",
          "grants-seam",
          "another-persons-value",
          "decision-table",
          "three-grants",
          "readme-changelog"
        ],
        "brief": "One place decides from the command's access, the place and what the member holds there, for running a command and for another person's value",
        "kind": "work",
        "steps": [
          {
            "id": "invoker",
            "name": "who asks, and where",
            "state": "done",
            "finished": "2026-12-31T15:16:14Z"
          },
          {
            "id": "run",
            "name": "the order of the decision",
            "state": "done",
            "finished": "2026-12-31T15:16:14Z"
          },
          {
            "id": "value",
            "name": "reading and changing another person's value",
            "state": "done",
            "finished": "2026-12-31T15:16:14Z"
          },
          {
            "id": "table",
            "name": "every case of both",
            "state": "done",
            "finished": "2026-12-31T15:16:14Z"
          },
          {
            "id": "grants",
            "name": "one that grants all, one that refuses all and one that fails",
            "state": "done",
            "finished": "2026-12-31T15:16:14Z"
          },
          {
            "id": "smoke",
            "name": "the gating cases",
            "state": "done",
            "finished": "2026-12-31T15:16:14Z"
          },
          {
            "id": "contributing",
            "name": "the module table",
            "state": "done",
            "finished": "2026-12-31T15:16:14Z"
          }
        ],
        "started": "2026-12-31T15:14:36Z",
        "finished": "2026-12-31T15:17:49Z",
        "report": "One place decides who may run a command and who may act on another person's value. The module's check passes with 1116 tests, and the API dump is unchanged since the stage before."
      },
      {
        "id": "s4",
        "name": "Proof",
        "state": "done",
        "rows": [
          "abi-dump-and-version"
        ],
        "brief": "The two modules the change reaches, the API reference and the umbrella's jars pass with it",
        "kind": "check",
        "steps": [
          {
            "id": "modules",
            "name": "check bottools-core and bottools-data-sqlite",
            "state": "done",
            "finished": "2026-12-31T15:18:16Z"
          },
          {
            "id": "reference",
            "name": "the umbrella's jars and the aggregated reference",
            "state": "done",
            "finished": "2026-12-31T15:18:54Z"
          }
        ],
        "started": "2026-12-31T15:17:49Z",
        "finished": "2026-12-31T15:18:54Z",
        "report": "Both modules' checks, the umbrella's jars and the aggregated reference pass.",
        "result": "passed"
      }
    ],
    "remediation": null,
    "open": [],
    "event": {
      "name": "document",
      "at": "2026-12-31T18:52:44Z",
      "note": "7 of 7 stages done"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-31T06:03:01Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-12-31T06:03:01Z",
          "ended": "2026-12-31T06:25:38Z",
          "endedBy": "halted",
          "to": "interview",
          "event": {
            "name": "sized",
            "at": "2026-12-31T06:03:01Z"
          },
          "detail": "Sized; the interview starts.",
          "interview": [
            {
              "text": "When a plugin's own check refuses a person and the bot uses the library's English default messages, what does the person read?",
              "options": [
                "The refusal's one English sentence, written for that person",
                "A sentence for the person, beside a separate message for the log",
                "One fixed sentence of the library's; the refusal's own text is for the log alone"
              ],
              "answer": "The refusal's one English sentence, written for the person refused; the default messages show it for a kind they do not know.",
              "asked": "2026-12-31T06:25:38Z",
              "answered": "2026-12-31T13:57:47Z"
            },
            {
              "text": "When the lookup of a server's grants fails, is the person told what a person without a grant is told, or that it could not be checked?",
              "options": [
                "The same refusal as without a grant, naming the level needed",
                "A refusal of its own kind, saying it could not be checked and naming the level needed"
              ],
              "answer": "A refusal of its own kind: it says that it could not be checked and names the level needed.",
              "asked": "2026-12-31T06:25:38Z",
              "answered": "2026-12-31T13:57:47Z"
            }
          ],
          "held": true
        },
        {
          "since": "2026-12-31T13:57:47Z",
          "ended": "2026-12-31T14:01:26Z",
          "endedBy": "researched",
          "to": "plan",
          "event": {
            "name": "resumed",
            "at": "2026-12-31T13:57:47Z"
          },
          "detail": "A refusal carries one English sentence written for the person refused, which the default messages show for a kind they do not know. A failed lookup of grants is a refusal of its own kind: it says that it could not be checked and names the level needed.",
          "interview": [
            {
              "text": "When a plugin's own check refuses a person and the bot uses the library's English default messages, what does the person read?",
              "options": [
                "The refusal's one English sentence, written for that person",
                "A sentence for the person, beside a separate message for the log",
                "One fixed sentence of the library's; the refusal's own text is for the log alone"
              ],
              "answer": "The refusal's one English sentence, written for the person refused; the default messages show it for a kind they do not know.",
              "asked": "2026-12-31T06:25:38Z",
              "answered": "2026-12-31T13:57:47Z"
            },
            {
              "text": "When the lookup of a server's grants fails, is the person told what a person without a grant is told, or that it could not be checked?",
              "options": [
                "The same refusal as without a grant, naming the level needed",
                "A refusal of its own kind, saying it could not be checked and naming the level needed"
              ],
              "answer": "A refusal of its own kind: it says that it could not be checked and names the level needed.",
              "asked": "2026-12-31T06:25:38Z",
              "answered": "2026-12-31T13:57:47Z"
            }
          ]
        }
      ],
      "plan": [
        {
          "since": "2026-12-31T14:01:26Z",
          "ended": "2026-12-31T15:04:57Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-31T15:03:07Z"
          },
          "detail": "`consequences.md` records that nothing is published and nothing that runs today changes, that `command-checks` (#115) and `command-context` (#119) stop waiting, and which gaps stay until the dispatcher (#120) asks the decision.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-31T14:01:26Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "done",
                "started": "2026-12-31T14:01:26Z",
                "finished": "2026-12-31T14:17:55Z",
                "report": "The design of this unit still fits the code and the four landed units, and what a refusal tells a person is settled."
              },
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-31T14:17:55Z",
                "finished": "2026-12-31T14:32:18Z",
                "report": "The plan is drafted in full: the question to a server's grants, what a refusal says, the decision itself with another person's value, four stages and 39 new test cases."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-31T14:32:18Z",
                "finished": "2026-12-31T14:53:00Z",
                "report": "The plan's main code was tried in a copy of the repository and holds; the check added the Experimental marker that was missing on the companion of AccessGrants, the check of bottools-data-sqlite to the runs, and a section on what was compiled.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-31T14:53:00Z",
                "finished": "2026-12-31T15:03:07Z",
                "report": "`consequences.md` records that nothing is published and nothing that runs today changes, that `command-checks` (#115) and `command-context` (#119) stop waiting, and which gaps stay until the dispatcher (#120) asks the decision."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-31T15:03:07Z",
                "finished": "2026-12-31T15:04:57Z",
                "report": "The plan is complete with no open consideration, and its main code has been compiled and run in a copy of the repository."
              }
            ]
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-31T15:04:57Z",
          "ended": "2026-12-31T15:08:15Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-31T15:04:57Z"
          },
          "detail": "The plan is complete with no open consideration, and its main code has been compiled and run in a copy of the repository.",
          "branch": "feat/issue-114-command-access"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-31T15:08:15Z",
          "ended": "2026-12-31T15:22:06Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-31T15:18:54Z",
            "note": "s4 reported done; Quality Review next"
          },
          "detail": "Both modules' checks, the umbrella's jars and the aggregated reference pass.",
          "stages": [
            {
              "id": "s1",
              "name": "The question to a server's grants",
              "state": "done",
              "rows": [
                "grants-seam"
              ],
              "brief": "What can be replaced is one question, has this server granted this command to this member, and by default the answer is no",
              "kind": "work",
              "steps": [
                {
                  "id": "request",
                  "name": "what the question carries",
                  "state": "done",
                  "finished": "2026-12-31T15:11:24Z"
                },
                {
                  "id": "grants",
                  "name": "the question and its default",
                  "state": "done",
                  "finished": "2026-12-31T15:11:24Z"
                },
                {
                  "id": "tests",
                  "name": "copies, equality, the default and an implementation by a lambda",
                  "state": "done",
                  "finished": "2026-12-31T15:11:24Z"
                }
              ],
              "started": "2026-12-31T15:08:15Z",
              "finished": "2026-12-31T15:12:42Z",
              "report": "A server's grants are asked one question, and the default answer is no. The module's check passes with 1084 tests, and the API dump is unchanged."
            },
            {
              "id": "s2",
              "name": "What a refusal says",
              "state": "done",
              "rows": [
                "the-decision",
                "the-refusal",
                "decision-table",
                "abi-dump-and-version"
              ],
              "brief": "A refusal is a failure with one text for the person refused, and its kinds say what was missing",
              "kind": "work",
              "steps": [
                {
                  "id": "level",
                  "name": "the Discord permission of each level, read by the registration too",
                  "state": "done",
                  "finished": "2026-12-31T15:13:08Z"
                },
                {
                  "id": "refusal",
                  "name": "the open class and its text",
                  "state": "done",
                  "finished": "2026-12-31T15:13:08Z"
                },
                {
                  "id": "kinds",
                  "name": "a level, a grant that could not be checked, a server, an own value",
                  "state": "done",
                  "finished": "2026-12-31T15:13:08Z"
                },
                {
                  "id": "dump",
                  "name": "the API dump with them",
                  "state": "done",
                  "finished": "2026-12-31T15:13:12Z"
                },
                {
                  "id": "tests",
                  "name": "what a refusal carries, and the exact texts",
                  "state": "done",
                  "finished": "2026-12-31T15:13:30Z"
                }
              ],
              "started": "2026-12-31T15:12:42Z",
              "finished": "2026-12-31T15:14:36Z",
              "report": "A refusal carries one text for the person refused, in four kinds. The registration reads each level's permission from the level. The API dump gains its 24 planned lines, and both modules' checks pass, with 1095 tests in bottools-core."
            },
            {
              "id": "s3",
              "name": "Who may run a command",
              "state": "done",
              "rows": [
                "the-decision",
                "grants-seam",
                "another-persons-value",
                "decision-table",
                "three-grants",
                "readme-changelog"
              ],
              "brief": "One place decides from the command's access, the place and what the member holds there, for running a command and for another person's value",
              "kind": "work",
              "steps": [
                {
                  "id": "invoker",
                  "name": "who asks, and where",
                  "state": "done",
                  "finished": "2026-12-31T15:16:14Z"
                },
                {
                  "id": "run",
                  "name": "the order of the decision",
                  "state": "done",
                  "finished": "2026-12-31T15:16:14Z"
                },
                {
                  "id": "value",
                  "name": "reading and changing another person's value",
                  "state": "done",
                  "finished": "2026-12-31T15:16:14Z"
                },
                {
                  "id": "table",
                  "name": "every case of both",
                  "state": "done",
                  "finished": "2026-12-31T15:16:14Z"
                },
                {
                  "id": "grants",
                  "name": "one that grants all, one that refuses all and one that fails",
                  "state": "done",
                  "finished": "2026-12-31T15:16:14Z"
                },
                {
                  "id": "smoke",
                  "name": "the gating cases",
                  "state": "done",
                  "finished": "2026-12-31T15:16:14Z"
                },
                {
                  "id": "contributing",
                  "name": "the module table",
                  "state": "done",
                  "finished": "2026-12-31T15:16:14Z"
                }
              ],
              "started": "2026-12-31T15:14:36Z",
              "finished": "2026-12-31T15:17:49Z",
              "report": "One place decides who may run a command and who may act on another person's value. The module's check passes with 1116 tests, and the API dump is unchanged since the stage before."
            },
            {
              "id": "s4",
              "name": "Proof",
              "state": "done",
              "rows": [
                "abi-dump-and-version"
              ],
              "brief": "The two modules the change reaches, the API reference and the umbrella's jars pass with it",
              "kind": "check",
              "steps": [
                {
                  "id": "modules",
                  "name": "check bottools-core and bottools-data-sqlite",
                  "state": "done",
                  "finished": "2026-12-31T15:18:16Z"
                },
                {
                  "id": "reference",
                  "name": "the umbrella's jars and the aggregated reference",
                  "state": "done",
                  "finished": "2026-12-31T15:18:54Z"
                }
              ],
              "started": "2026-12-31T15:17:49Z",
              "finished": "2026-12-31T15:18:54Z",
              "report": "Both modules' checks, the umbrella's jars and the aggregated reference pass.",
              "result": "passed"
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-31T15:22:06Z",
          "ended": "2026-12-31T15:28:33Z",
          "endedBy": "qa-pass",
          "to": "document",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-31T15:22:06Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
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
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-31T15:28:33Z",
          "ended": "2026-12-31T16:16:19Z",
          "endedBy": "halted",
          "to": "document",
          "event": {
            "name": "document",
            "at": "2026-12-31T16:16:19Z",
            "note": "4 of 7 stages done"
          },
          "detail": "The README and the changelog say what the change brings. Whether dated notes are added to the phase design and to an earlier unit's consequences is still open; the state boards follow that decision.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-31T15:28:37Z",
                "finished": "2026-12-31T15:39:13Z",
                "report": "The review of the code's documentation gave six findings: four places where the KDoc says more than the code holds or leaves something out, and two line comments. They are being applied."
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-31T15:39:13Z",
                "finished": "2026-12-31T15:55:09Z",
                "report": "The findings of both reviews are applied, comments and KDoc alone, and the checks of both modules, the umbrella's jars and the aggregated API reference pass with no warning."
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "finished": "2026-12-31T15:55:09Z",
                "report": "The findings of both reviews are applied, comments and KDoc alone, and the checks of both modules, the umbrella's jars and the aggregated API reference pass with no warning."
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "current",
                "started": "2026-12-31T15:55:09Z"
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "started": "2026-12-31T16:12:24Z",
                "finished": "2026-12-31T16:16:19Z",
                "report": "The README and the changelog say what the change brings. Whether dated notes are added to the phase design and to an earlier unit's consequences is still open; the state boards follow that decision."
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
              "text": "Should three dated notes be added to documents outside this issue's folder, saying where what was built differs from them: two in the phase design (where the access decision stands, and the two added kinds of refusal) and one in the consequences of the command definition (no public reading of an access's level and lock was needed)?",
              "options": [
                "Add all three notes",
                "Add the two notes in the phase design only",
                "Add none"
              ],
              "answer": null,
              "asked": "2026-12-31T16:16:19Z",
              "answered": "2026-12-31T18:27:02Z"
            }
          ]
        }
      ]
    },
    "next": null,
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
        "since": "2026-12-31T06:25:38Z",
        "ended": "2026-12-31T13:57:47Z",
        "by": "halted"
      },
      {
        "step": "document",
        "since": "2026-12-31T16:16:19Z",
        "ended": "2026-12-31T18:27:02Z",
        "by": "halted"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-31T15:28:37Z",
          "finished": "2026-12-31T15:39:13Z",
          "report": "The review of the code's documentation gave six findings: four places where the KDoc says more than the code holds or leaves something out, and two line comments. They are being applied."
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-31T15:39:13Z",
          "finished": "2026-12-31T15:55:09Z",
          "report": "The findings of both reviews are applied, comments and KDoc alone, and the checks of both modules, the umbrella's jars and the aggregated API reference pass with no warning."
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "finished": "2026-12-31T15:55:09Z",
          "report": "The findings of both reviews are applied, comments and KDoc alone, and the checks of both modules, the umbrella's jars and the aggregated API reference pass with no warning."
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-31T15:55:09Z",
          "finished": "2026-12-31T18:27:02Z",
          "report": "The dated notes are written, and the record of what was built and its consequences name them. The state boards are next."
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "started": "2026-12-31T16:12:24Z",
          "finished": "2026-12-31T16:16:19Z",
          "report": "The README and the changelog say what the change brings. Whether dated notes are added to the phase design and to an earlier unit's consequences is still open; the state boards follow that decision."
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-31T18:27:02Z",
          "finished": "2026-12-31T18:47:41Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-31T18:47:41Z",
          "finished": "2026-12-31T18:52:44Z"
        }
      ]
    },
    "asked": [
      {
        "step": "document",
        "text": "Should three dated notes be added to documents outside this issue's folder, saying where what was built differs from them: two in the phase design (where the access decision stands, and the two added kinds of refusal) and one in the consequences of the command definition (no public reading of an access's level and lock was needed)?",
        "options": [
          "Add all three notes",
          "Add the two notes in the phase design only",
          "Add none"
        ],
        "answer": null,
        "asked": "2026-12-31T16:16:19Z",
        "answered": "2026-12-31T18:27:02Z"
      }
    ]
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Research verified, in #5's run",
      "date": "2026-12-28",
      "ref": "../research/README.md",
      "note": "written on this board at sized from #5's findings on who may run a command, architecture §7.5 and this unit's row in §13.1, and what #111 left to this unit; the code, the README, the changelog and the ABI dump are read as #113 left them"
    },
    {
      "column": "considered",
      "label": "Architecture final, in #5's run",
      "date": "2026-12-28",
      "ref": "../architecture.md",
      "note": "the options #5's architecture weighed for this unit: §7.5, its alternatives (§12), its non-goals (§4) and the contracts of §13.2, with the findings behind them, the answers to this run's two interview questions (2026-12-31), and the choices still open; this unit's own plan adds to them at plan acceptance"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-31",
      "ref": "plan.md",
      "note": "four stages, from the question to a server's grants to one that proves the modules and the API reference, with the consequences; the plan settles the four options left open, the package of `Denial`, what a refusal outside a server names, where a failing implementation of the grants is logged and the public reading of an access's level and lock, and adds the options it weighed on where the decision stands, a direct message, an opt-in to implement the grants and the shape of a refusal"
    }
  ],
  "trail": [
    {
      "date": "2026-12-31",
      "column": "gap",
      "label": "Sized; the interview starts"
    },
    {
      "date": "2026-12-31",
      "column": "gap",
      "label": "Halted at the interview: waiting on you (Your answers to two questions on what a refused person reads.)"
    },
    {
      "date": "2026-12-31",
      "column": "gap",
      "label": "Resumed at the interview"
    },
    {
      "date": "2026-12-31",
      "column": "gap",
      "label": "Nothing to research; the plan next"
    },
    {
      "date": "2026-12-31",
      "column": "verdict",
      "label": "Plan stage: write · re-pass: done — The design of this unit still fits the code and the four landed units, and what a refusal tells a person is settled."
    },
    {
      "date": "2026-12-31",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The plan is drafted in full: the question to a server's grants, what a refusal says, the decision itself with another person's value, four stages and 39 new test cases."
    },
    {
      "date": "2026-12-31",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The plan's main code was tried in a copy of the repository and holds; the check added the Experimental marker that was missing on the companion of AccessGrants, the check of bottools-data-sqlite to the runs, and a section on what was compiled."
    },
    {
      "date": "2026-12-31",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — `consequences.md` records that nothing is published and nothing that runs today changes, that `command-checks` (#115) and `command-context` (#119) stop waiting, and which gaps stay until the dispatcher (#120) asks the decision."
    },
    {
      "date": "2026-12-31",
      "column": "verdict",
      "label": "Plan accepted"
    },
    {
      "date": "2026-12-31",
      "column": "built",
      "label": "Branch `feat/issue-114-command-access` cut; implementation starts at s1"
    },
    {
      "date": "2026-12-31",
      "column": "built",
      "label": "s1 done; s2 current: What a refusal says"
    },
    {
      "date": "2026-12-31",
      "column": "built",
      "label": "s2 done; s3 current: Who may run a command"
    },
    {
      "date": "2026-12-31",
      "column": "built",
      "label": "s3 done; s4 current: Proof"
    },
    {
      "date": "2026-12-31",
      "column": "built",
      "label": "Implementation done (4 stages); Quality Review next"
    },
    {
      "date": "2026-12-31",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-31",
      "column": "built",
      "label": "Quality Review 1: approved"
    },
    {
      "date": "2026-12-31",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-31",
      "column": "built",
      "label": "Document: Reconcile documentation current"
    },
    {
      "date": "2026-12-31",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-31",
      "column": "built",
      "label": "Document: Reconcile plan, README and CHANGELOG in parallel"
    },
    {
      "date": "2026-12-31",
      "column": "built",
      "label": "Halted at the Document step: waiting on you (Your decision on three dated notes in documents of the phase and of an earlier unit.)"
    },
    {
      "date": "2026-12-31",
      "column": "built",
      "label": "Resumed at the Document step"
    },
    {
      "date": "2026-12-31",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-31",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-31",
      "column": "built",
      "label": "Document: every stage done"
    }
  ],
  "rows": [
    {
      "id": "the-decision",
      "group": "Code",
      "name": "The one decision who may run a command",
      "system": "command-model",
      "where": "`bottools-core`: `com.spartanlabs.bottools.command.check`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing decides whether a person may run a command. A node holds its access, the stricter of its own and those above it, and the registration reads the level to tell Discord whom to show the command to. No function takes a member's permissions, and the lock is kept and never applied.",
        "evidence": [
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/CommandNode.kt:45` — the access that holds at a node, which no decision reads",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/access/Access.kt:21` — the level and the lock, both internal",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/registration/CommandProjection.kt:83` — the level is read to register a command, and nowhere else",
          "`legacy/src/main/kotlin/bottools/plugins/reactionroles/AddReactionRole.kt:20` — the old command ties a role to a reaction with no check of who asks"
        ],
        "source": "../architecture.md §7.5",
        "link": "../architecture.md#75-access"
      },
      "options": [
        {
          "id": "one-internal-decision",
          "name": "One internal function that every path asks",
          "verdict": "accepted",
          "why": "The dispatcher, help, suggestions and component routes get the same answer in every form. It passes a command open to everyone, refuses a level outside a server, passes an administrator and a holder of the level's permission, refuses a locked command, and only then asks `AccessGrants`. A failed lookup of grants refuses too, with a kind of refusal of its own.",
          "source": "../architecture.md §7.5; the answers to this run's interview, 2026-12-31",
          "link": "../architecture.md#75-access"
        },
        {
          "id": "discords-side-as-the-decision",
          "name": "What Discord's client enforces as the decision",
          "verdict": "declined",
          "why": "A server can change a slash command's permissions in Discord's own settings, and a typed message passes them by.",
          "source": "../research/command-access.md §6",
          "link": "../research/command-access.md#discords-side"
        },
        {
          "id": "permissions-in-the-channel",
          "name": "The member's permissions in the channel",
          "verdict": "declined",
          "why": "The levels are permissions of the server, and a channel's overwrites change neither of them. The decision takes the member's permissions in the server.",
          "source": "../architecture.md §7.5",
          "link": "../architecture.md#75-access"
        },
        {
          "id": "owner-passes-every-check",
          "name": "The bot's owner passing every check",
          "verdict": "declined",
          "why": "\"Administrator\" would then mean something besides Discord's permission. A command for the owner alone is a check.",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "where-a-failing-grant-is-logged",
          "name": "Where a failure of `AccessGrants` is logged: in the decision or in the dispatcher",
          "verdict": "deferred",
          "why": "§7.5 has the decision log it as a named event. §7.9 counts that event among the dispatcher's, which #120 brings with their rows in `docs/logging-events.md`, and this unit's scope names no event.",
          "source": "../architecture.md §7.5, §7.9",
          "link": "../architecture.md#79-the-dispatcher"
        },
        {
          "id": "decision-in-the-access-package",
          "name": "The decision in `command.access`, as the phase design lists it",
          "verdict": "declined",
          "why": "`Denial` carries an `Access`, and the decision returns a `Denial`. The two packages would then use each other, which the phase design rules out.",
          "source": "plan.md §5.3",
          "link": "plan.md#53-where-the-decision-stands"
        },
        {
          "id": "permissions-resolved-from-a-direct-message",
          "name": "A person's permissions in a server, resolved from a direct message",
          "verdict": "declined",
          "why": "A command that needs a level is refused there. No issue holds this: it comes with the change that needs it.",
          "source": "plan.md §4, §12",
          "link": "plan.md#4-non-goals"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`AccessDecision.mayRun` was built as the one internal function that decides who may run a command. It is not given the form of the invocation.",
            "state": "as-planned"
          },
          {
            "text": "An access of the level Everyone passes first, before the place is looked at, locked or not.",
            "state": "as-planned"
          },
          {
            "text": "A level outside a server is refused with `Denial.GuildOnly`, before the permissions are read.",
            "state": "as-planned"
          },
          {
            "text": "A member who holds `ADMINISTRATOR` was made to pass at every level, before the lock and the grants.",
            "state": "as-planned"
          },
          {
            "text": "A member who holds the permission of the level passes at the same place, so a lock does not stop them.",
            "state": "as-planned"
          },
          {
            "text": "The lock was put before the grants: below its level, a member gets `Denial.LevelNotMet`, and nothing is asked.",
            "state": "as-planned"
          },
          {
            "text": "The decision was given an `Invoker`, whose permissions are documented as those in the server and not those in the channel. It checks neither.",
            "state": "as-planned"
          },
          {
            "text": "`AccessDecision` was written in `command.check`, beside `Denial` and `Invoker`. Nothing in `command.access` uses that package.",
            "state": "as-planned"
          },
          {
            "text": "`AccessLevel` got the property `permission`, which is `null` for Everyone. The default permission of the registration is read from it, in place of a mapping of its own.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "A failure of `AccessGrants` is not logged by the decision. It travels as the cause of `Denial.GrantUnknown`, and logging it is left to the dispatcher (#120).",
            "why": "The dispatcher brings the named events of a command with their rows in `docs/logging-events.md`.",
            "when": "#114 plan",
            "ref": "plan.md#512-logging",
            "settles": {
              "option": "where-a-failing-grant-is-logged",
              "verdict": "accepted"
            }
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "One internal decision, `AccessDecision.mayRun`, says who may run a command, the same in every form.",
            "ref": "plan.md#52-the-order-of-the-decision",
            "excerpt": {
              "ref": "plan.md#52-the-order-of-the-decision",
              "heading": "5.2 The order of the decision",
              "paragraph": "`AccessDecision.mayRun` takes a command's path, its access as the tree holds it, and the invoker.",
              "hash": "42ba5905cd60"
            }
          },
          {
            "text": "A command that everyone may run passes anywhere, locked or not.",
            "ref": "plan.md#52-the-order-of-the-decision",
            "excerpt": {
              "ref": "plan.md#52-the-order-of-the-decision",
              "heading": "5.2 The order of the decision",
              "paragraph": "`AccessDecision.mayRun` takes a command's path, its access as the tree holds it, and the invoker.",
              "hash": "42ba5905cd60"
            }
          },
          {
            "text": "A command that needs a level is refused outside a server.",
            "ref": "plan.md#52-the-order-of-the-decision",
            "excerpt": {
              "ref": "plan.md#52-the-order-of-the-decision",
              "heading": "5.2 The order of the decision",
              "paragraph": "`AccessDecision.mayRun` takes a command's path, its access as the tree holds it, and the invoker.",
              "hash": "42ba5905cd60"
            }
          },
          {
            "text": "A member with the Administrator permission passes every level.",
            "ref": "plan.md#52-the-order-of-the-decision",
            "excerpt": {
              "ref": "plan.md#52-the-order-of-the-decision",
              "heading": "5.2 The order of the decision",
              "paragraph": "`AccessDecision.mayRun` takes a command's path, its access as the tree holds it, and the invoker.",
              "hash": "42ba5905cd60"
            }
          },
          {
            "text": "A member with the permission of the level passes, on a locked command too.",
            "ref": "plan.md#52-the-order-of-the-decision",
            "excerpt": {
              "ref": "plan.md#52-the-order-of-the-decision",
              "heading": "5.2 The order of the decision",
              "paragraph": "`AccessDecision.mayRun` takes a command's path, its access as the tree holds it, and the invoker.",
              "hash": "42ba5905cd60"
            }
          },
          {
            "text": "A member below the level of a locked command is refused before the grants are asked.",
            "ref": "plan.md#52-the-order-of-the-decision",
            "excerpt": {
              "ref": "plan.md#52-the-order-of-the-decision",
              "heading": "5.2 The order of the decision",
              "paragraph": "`AccessDecision.mayRun` takes a command's path, its access as the tree holds it, and the invoker.",
              "hash": "42ba5905cd60"
            }
          },
          {
            "text": "The permissions that count are the member's in the server, never those in a channel.",
            "ref": "plan.md#52-the-order-of-the-decision",
            "excerpt": {
              "ref": "plan.md#52-the-order-of-the-decision",
              "heading": "5.2 The order of the decision",
              "paragraph": "`AccessDecision.mayRun` takes a command's path, its access as the tree holds it, and the invoker.",
              "hash": "42ba5905cd60"
            }
          },
          {
            "text": "The decision stands in `command.check`, beside `Denial`, so that `command.access` never uses that package.",
            "ref": "plan.md#53-where-the-decision-stands",
            "excerpt": {
              "ref": "plan.md#53-where-the-decision-stands",
              "heading": "5.3 Where the decision stands",
              "paragraph": "The decision stands in `command.check`, beside `Denial`. `Denial` carries an `Access`, and the decision returns a `Denial`. With the decision in `command.access` the two packages would use each other, which the phase design's §5.2 rules out (\"There are no cycles\"). So `command.access` holds `Access`, `AccessGrants` and `AccessRequest`. The phase design's §5.1 and §6 list the decision under `command.access`.",
              "hash": "62a2bb012217"
            }
          },
          {
            "text": "The permission of a level is kept once, on `AccessLevel`, and the registration reads it there.",
            "ref": "plan.md#59-the-permission-of-a-level",
            "excerpt": {
              "ref": "plan.md#59-the-permission-of-a-level",
              "heading": "5.9 The permission of a level",
              "paragraph": "`AccessLevel` gets the permission of each level: none for Everyone, `MANAGE_SERVER` for Manager and `ADMINISTRATOR` for Administrator. It is the one mapping, and serves the decision, the texts of a refusal and the default permission of the registration. `defaultPermission` reads it in place of its own `when`. What is registered is the same, which the landed `CommandProjectionTest`, `RegistrationJsonDeterministicTest` and `RegistrationGatingTest` hold.",
              "hash": "3235e76810c9"
            }
          }
        ],
        "defense": "One function in one place gives every form of a command the same answer, and what an application can replace is asked last. So no implementation of the grants changes the pass of an administrator, the lock or the refusal outside a server. The plan settles two things that were open. The decision stands in `command.check`, beside the `Denial` it returns, since in `command.access` the two packages would use each other. A failure of the grants is refused here and logged by the dispatcher (#120), so the decision itself logs nothing.",
        "steps": [
          {
            "id": "s2.level",
            "what": "Give each level its permission of Discord's, and have the registration read it there in place of its own mapping.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/access/Access.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/registration/CommandProjection.kt"
            ],
            "check": "`./gradlew :bottools-core:apiDump`, a review of the dump, then `./gradlew :bottools-core:check :bottools-data-sqlite:check`",
            "link": "plan.md#59-the-permission-of-a-level"
          },
          {
            "id": "s3.invoker",
            "what": "Add who asks and from where, with the roles and the permissions held in the server.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/check/Invoker.kt"
            ],
            "check": "`./gradlew :bottools-core:check`, with the ABI dump unchanged since stage s2",
            "link": "plan.md#67-commandcheckinvokerkt"
          },
          {
            "id": "s3.run",
            "what": "Add the decision of who may run a command, in its six steps.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/check/AccessDecision.kt"
            ],
            "check": "`./gradlew :bottools-core:check`, with the ABI dump unchanged since stage s2",
            "link": "plan.md#68-commandcheckaccessdecisionkt"
          },
          {
            "id": "s3.smoke",
            "what": "Add the smoke cases of the decision.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/command/check/AccessGatingTest.kt"
            ],
            "check": "`./gradlew :bottools-core:check`, with the ABI dump unchanged since stage s2",
            "link": "plan.md#82-gating-set"
          }
        ],
        "tests": [
          "deterministic — `AccessDecisionDeterministicTest` (new, 1 case, shared): six accesses against five invokers, with the default grants",
          "component — `AccessDecisionTest` (new, 12 cases, shared): the decision with implementations of the grants, and what each is asked",
          "gating — `AccessGatingTest` (new, 3 cases, shared): a manager runs a manager's command, and a member is refused with the level",
          "`CommandProjectionTest`, `RegistrationJsonDeterministicTest` and `RegistrationGatingTest` pass unchanged, so what is registered stays the same"
        ],
        "risks": [
          "What the decision is given is not checked: permissions of a channel would lead to a wrong answer and to no error",
          "Nothing asks the decision until #120, and that a real member's permissions are what it is given is for #121 to hold",
          "A command that needs a level is refused in a direct message, also to a person who has the permission in a server"
        ],
        "source": "plan.md §1, §2.2, §4, §5.2, §5.3, §5.9, §6.3, §6.4, §6.7, §6.8, §8, §9",
        "link": "plan.md#52-the-order-of-the-decision"
      }
    },
    {
      "id": "grants-seam",
      "group": "Code",
      "name": "`AccessGrants` and its request",
      "system": "command-model",
      "where": "`bottools-core`: `com.spartanlabs.bottools.command.access`",
      "gap": {
        "kind": "missing",
        "summary": "No server can grant a command to someone below its level, and no place exists to answer that question. `Access` says a locked one cannot be loosened, and nothing can loosen any. Its level and its lock cannot be read outside the module either, so a consumer could not tell what a request asks for.",
        "evidence": [
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/access/Access.kt:11` — \"A server cannot loosen a locked access\", with nothing that loosens one",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/access/Access.kt:21` — the level and the lock, internal",
          "`../111-command-definition/consequences.md:243` — reading them in public is left to this unit, if a consumer's grants need it",
          "`../architecture.md:895` — what the request carries, the command's access among it"
        ],
        "source": "../architecture.md §7.5",
        "link": "../architecture.md#75-access"
      },
      "options": [
        {
          "id": "grants-that-only-add",
          "name": "`AccessGrants`, one question that can only add access",
          "signature": "suspend fun isGranted(request: AccessRequest): Result<Boolean>",
          "verdict": "accepted",
          "why": "It is asked only about a member below the level of an unlocked command, and the default grants nothing. The administrator's pass, the lock and the checks are applied outside it, so no implementation can shut an administrator out or open a locked command. When it fails, the person is refused and told that it could not be checked. It is Experimental until the permission system is built against it.",
          "source": "../architecture.md §7.5; the answers to this run's interview, 2026-12-31",
          "link": "../architecture.md#75-access"
        },
        {
          "id": "seam-returns-decision",
          "name": "A seam that returns the whole access decision",
          "verdict": "declined",
          "why": "One forgotten branch of an implementation opens a locked command or shuts an administrator out.",
          "wins": "a permission system that must narrow as well as loosen",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "asked-about-everyone",
          "name": "The seam asked about every member",
          "verdict": "declined",
          "why": "A failing store would then refuse commands that need no permission, and help would cost a read for each command.",
          "source": "../research/command-access.md §5",
          "link": "../research/command-access.md#5-pitfalls--regrets"
        },
        {
          "id": "discord-permissions-as-grants",
          "name": "Discord's own command permissions as the store of grants",
          "verdict": "declined",
          "why": "They cannot name a permission, stop at the top-level command, cover no typed message, are lost on a rename, and can be changed by someone who is not an administrator.",
          "wins": "a bot that offers no typed form",
          "source": "../architecture.md §12",
          "link": "../architecture.md#12-alternatives-considered"
        },
        {
          "id": "form-or-jda-in-the-request",
          "name": "The form of the invocation, or a JDA object, in the request",
          "verdict": "declined",
          "why": "A grant that depends on the form breaks the same decision in every form. The request holds ids, roles and permissions, and its constructor is public, so a consumer can test an implementation.",
          "source": "../research/command-access.md §6",
          "link": "../research/command-access.md#where-the-decision-is-made"
        },
        {
          "id": "public-level-and-lock",
          "name": "Public reading of an access's level and lock",
          "verdict": "deferred",
          "why": "#111 kept both internal and left the choice to this unit: they become public if a consumer's grants need them.",
          "source": "../111-command-definition/consequences.md §6",
          "link": "../111-command-definition/consequences.md#6-follow-ups"
        },
        {
          "id": "opt-in-to-implement",
          "name": "An opt-in of its own for implementing `AccessGrants`",
          "verdict": "declined",
          "why": "The compiler takes no such marker on a `fun interface`, and the Experimental marker on the type already asks for the opt-in.",
          "source": "plan.md §2.3, §6.2",
          "link": "plan.md#62-commandaccessaccessgrantskt",
          "signature": "@SubclassOptInRequired"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`AccessGrants` was built as a `fun interface` with one suspending function, `isGranted`, from an `AccessRequest` to a `Result<Boolean>`.",
            "state": "as-planned"
          },
          {
            "text": "The question was put last in the decision, so it is reached only in a server, by a member below the level, on an access that is not locked.",
            "state": "as-planned"
          },
          {
            "text": "`AccessGrants.None` was built to answer no to every request.",
            "state": "as-planned"
          },
          {
            "text": "`AccessRequest` was given the member's permissions as its only JDA type. It copies the roles and the permissions into sets that cannot be changed.",
            "state": "as-planned"
          },
          {
            "text": "A failure that is returned and an exception that is thrown both become `Denial.GrantUnknown`, with what went wrong as the cause. The caller's own cancellation and an `Error` pass through.",
            "state": "as-planned"
          },
          {
            "text": "Nothing in the two packages logs. The failure was kept as the cause of `Denial.GrantUnknown`, for the dispatcher (#120).",
            "state": "as-planned"
          },
          {
            "text": "The level and the lock of an `Access` were left internal.",
            "state": "as-planned"
          },
          {
            "text": "`AccessGrants`, its companion and `AccessRequest` were marked `@ExperimentalBotToolsApi`.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "The level and the lock of an `Access` get no public reading.",
            "why": "The grants are asked about an unlocked `Manager` or `Administrator` alone, which `==` tells apart. Accessors can be added later without a break.",
            "when": "#114 plan",
            "ref": "plan.md#4-non-goals",
            "settles": {
              "option": "public-level-and-lock",
              "verdict": "declined"
            }
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`AccessGrants` is a `fun interface` with one suspending question, from an `AccessRequest` to a `Result<Boolean>`.",
            "ref": "plan.md#56-the-question-to-a-servers-grants",
            "excerpt": {
              "ref": "plan.md#56-the-question-to-a-servers-grants",
              "heading": "5.6 The question to a server's grants",
              "paragraph": "`AccessGrants` is a `fun interface` with one suspending function, from an `AccessRequest` to a `Result<Boolean>`. `AccessGrants.None` answers no to everything, and is what a bot without a permission system runs with. · It is asked only in a server, about a member who holds neither Administrator nor the permission of the level that is asked of them, on an access that is not locked. For a command that level is the command's own; for another person's value it is Administrator. · The request for a command carries the access as declared, which is never locked at that point, and no `valueOwner`. …",
              "hash": "c69a2774addb"
            }
          },
          {
            "text": "It is asked only in a server, about a member below the level asked of them, on an access that is not locked.",
            "ref": "plan.md#56-the-question-to-a-servers-grants",
            "excerpt": {
              "ref": "plan.md#56-the-question-to-a-servers-grants",
              "heading": "5.6 The question to a server's grants",
              "paragraph": "`AccessGrants` is a `fun interface` with one suspending function, from an `AccessRequest` to a `Result<Boolean>`. `AccessGrants.None` answers no to everything, and is what a bot without a permission system runs with. · It is asked only in a server, about a member who holds neither Administrator nor the permission of the level that is asked of them, on an access that is not locked. For a command that level is the command's own; for another person's value it is Administrator. · The request for a command carries the access as declared, which is never locked at that point, and no `valueOwner`. …",
              "hash": "c69a2774addb"
            }
          },
          {
            "text": "Its default, `AccessGrants.None`, grants nothing.",
            "ref": "plan.md#56-the-question-to-a-servers-grants",
            "excerpt": {
              "ref": "plan.md#56-the-question-to-a-servers-grants",
              "heading": "5.6 The question to a server's grants",
              "paragraph": "`AccessGrants` is a `fun interface` with one suspending function, from an `AccessRequest` to a `Result<Boolean>`. `AccessGrants.None` answers no to everything, and is what a bot without a permission system runs with. · It is asked only in a server, about a member who holds neither Administrator nor the permission of the level that is asked of them, on an access that is not locked. For a command that level is the command's own; for another person's value it is Administrator. · The request for a command carries the access as declared, which is never locked at that point, and no `valueOwner`. …",
              "hash": "c69a2774addb"
            }
          },
          {
            "text": "An `AccessRequest` carries no JDA object but the member's permissions.",
            "ref": "plan.md#56-the-question-to-a-servers-grants",
            "excerpt": {
              "ref": "plan.md#56-the-question-to-a-servers-grants",
              "heading": "5.6 The question to a server's grants",
              "paragraph": "`AccessGrants` is a `fun interface` with one suspending function, from an `AccessRequest` to a `Result<Boolean>`. `AccessGrants.None` answers no to everything, and is what a bot without a permission system runs with. · It is asked only in a server, about a member who holds neither Administrator nor the permission of the level that is asked of them, on an access that is not locked. For a command that level is the command's own; for another person's value it is Administrator. · The request for a command carries the access as declared, which is never locked at that point, and no `valueOwner`. …",
              "hash": "c69a2774addb"
            }
          },
          {
            "text": "A failure of an implementation, returned or thrown, refuses as `Denial.GrantUnknown`.",
            "ref": "plan.md#57-when-the-grants-cannot-answer",
            "excerpt": {
              "ref": "plan.md#57-when-the-grants-cannot-answer",
              "heading": "5.7 When the grants cannot answer",
              "paragraph": "The call is `suspendCatching { grants.isGranted(request).getOrThrow() }`, so a thrown exception and a returned failure count the same.",
              "hash": "615e4cf9e036"
            }
          },
          {
            "text": "The dispatcher (#120) logs a failing implementation, from the cause of `Denial.GrantUnknown`.",
            "ref": "plan.md#512-logging",
            "excerpt": {
              "ref": "plan.md#512-logging",
              "heading": "5.12 Logging",
              "paragraph": "Nothing here logs, and no event name is added. A failing implementation of the grants travels as the cause of `GrantUnknown`. #120 logs it as a named event and adds its row to `CoreEvents` and `docs/logging-events.md`.",
              "hash": "b52052641034"
            }
          },
          {
            "text": "An access gets no public reading of its level or its lock.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "Each with its owner, where it has one:",
              "hash": "4556c7e930a6"
            }
          },
          {
            "text": "`AccessGrants` and `AccessRequest` are Experimental until the permission system (#131) is built against them.",
            "ref": "plan.md#510-tiers-and-linkage",
            "excerpt": {
              "ref": "plan.md#510-tiers-and-linkage",
              "heading": "5.10 Tiers and linkage",
              "paragraph": "Fixed for good at the first release: `Denial`, `reason`, the four kinds and their properties. A further kind, or a further member, can be added later, so a caller branches on kinds with an `else`. · No landed public signature changes. The ABI dump only gains lines, and nothing Experimental appears in it.",
              "hash": "5ad22447044e"
            }
          }
        ],
        "defense": "The smallest question that a permission system needs is whether this server has granted this to this member. It is asked only where the answer can let someone in, so a wrong or failing implementation refuses nobody who meets the level. The plan settles the public reading of an access's level and lock, which was open: none is needed, because an implementation is asked about an unlocked `Manager` or `Administrator` alone, and `==` tells the two apart. A thrown exception and a returned failure count the same, and the caller's own cancellation passes through.",
        "steps": [
          {
            "id": "s1.request",
            "what": "Add what the grants are asked, as one value that cannot be changed.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/access/AccessRequest.kt"
            ],
            "check": "`./gradlew :bottools-core:check`, with the ABI dump unchanged",
            "link": "plan.md#61-commandaccessaccessrequestkt"
          },
          {
            "id": "s1.grants",
            "what": "Add the question and its default, both the type and its companion marked Experimental.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/access/AccessGrants.kt"
            ],
            "check": "`./gradlew :bottools-core:check`, with the ABI dump unchanged",
            "link": "plan.md#62-commandaccessaccessgrantskt"
          },
          {
            "id": "s1.tests",
            "what": "Test the copies, the equality and the text of a request, the default, and an implementation written as a lambda.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/access/AccessRequestTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/access/AccessGrantsTest.kt"
            ],
            "check": "`./gradlew :bottools-core:check`, with the ABI dump unchanged",
            "link": "plan.md#83-component-set"
          },
          {
            "id": "s3.run",
            "what": "Ask the grants as the last step of the decision, and refuse a failure as one that could not be checked.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/check/AccessDecision.kt"
            ],
            "check": "`./gradlew :bottools-core:check`, with the ABI dump unchanged since stage s2",
            "link": "plan.md#57-when-the-grants-cannot-answer"
          }
        ],
        "tests": [
          "component — `AccessRequestTest` (new, 4 cases): the seven values of a request, its equality, its copies and its text",
          "component — `AccessGrantsTest` (new, 3 cases): the default, and an implementation written as a lambda",
          "component — `AccessDecisionTest` (new, 12 cases, shared): a failure, an exception, a time limit that runs out and a cancellation"
        ],
        "risks": [
          "An implementation that looks at the path alone also hands out the reach over other members' values: its documentation says so, and nothing enforces it",
          "That the permission system (#131) looks at `valueOwner` is assumed",
          "No time limit is set, so a slow implementation holds up an answer",
          "The text of a request holds ids that identify people, so an implementation that logs one logs data about them",
          "Nothing logs a failing implementation until #120"
        ],
        "source": "plan.md §1, §3, §4, §5.6, §5.7, §5.10, §5.12, §6.1, §6.2, §8.3, §9",
        "link": "plan.md#56-the-question-to-a-servers-grants"
      }
    },
    {
      "id": "the-refusal",
      "group": "Code",
      "name": "`Denial`, the refusal as data",
      "system": "command-model",
      "where": "`bottools-core`: `com.spartanlabs.bottools.command.check`",
      "gap": {
        "kind": "missing",
        "summary": "No failure says that a person may not run a command. The command model's failures are those of an argument and of a definition. The checks (#115), the context's access question (#119) and the dispatcher (#120) all wait for a refusal that says what was missing.",
        "evidence": [
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/failure/BotToolsException.kt:23` — the stackless base that a refusal extends",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/ArgumentError.kt` — the failures of an argument, the one kind an invocation has today",
          "`../architecture.md:899` — a refusal carries the level needed",
          "`../architecture.md:375` — the phase design lists `Denial` in `command.check`, which uses `command.access`"
        ],
        "source": "../architecture.md §7.5",
        "link": "../architecture.md#75-access"
      },
      "options": [
        {
          "id": "denial-with-the-level",
          "name": "`Denial`, an open, stackless failure with one sentence for the person refused, and kinds that carry the level needed",
          "verdict": "accepted",
          "why": "A refusal is data that `CommandMessages` words, and a plugin adds refusals of its own. Each carries one English sentence written for the person refused, which the default messages show for a kind they do not know. A failed lookup of grants has a kind of its own, which says that it could not be checked and names the level needed. `Denial` is a Supported Extension.",
          "source": "../architecture.md §7.5, §7.6; the answers to this run's interview, 2026-12-31",
          "link": "../architecture.md#76-checks-and-messages"
        },
        {
          "id": "separate-message-for-the-log",
          "name": "A sentence for the person, beside a separate message for the log",
          "verdict": "declined",
          "why": "The answer to the interview's first question gives a refusal one sentence, written for the person refused.",
          "source": "the answers to this run's interview, 2026-12-31"
        },
        {
          "id": "one-fixed-sentence",
          "name": "One fixed sentence of the library's, the refusal's own text for the log alone",
          "verdict": "declined",
          "why": "The person would not read what a plugin's own refusal says. The answer to the interview's first question has the default messages show that text.",
          "source": "the answers to this run's interview, 2026-12-31"
        },
        {
          "id": "failed-lookup-as-no-grant",
          "name": "A failed lookup of grants answered with the same refusal as a missing grant",
          "verdict": "declined",
          "why": "The person would not learn that their grants could not be checked. The answer to the interview's second question gives this case a kind of its own, which still names the level needed.",
          "source": "the answers to this run's interview, 2026-12-31"
        },
        {
          "id": "package-of-denial",
          "name": "The package `Denial` stands in",
          "verdict": "deferred",
          "why": "The phase design lists it in `command.check`, which uses `command.access`. The decision stands in `command.access` and returns a `Denial`, so the two packages would use each other, and §5.2 rules cycles out.",
          "source": "../architecture.md §5.1, §5.2",
          "link": "../architecture.md#52-dependency-direction"
        },
        {
          "id": "refusal-outside-a-server",
          "name": "What a refusal outside a server names: the level or the server",
          "verdict": "deferred",
          "why": "§7.6 lists a kind for each. This unit's scope names the level's alone, and the kinds of the supplied checks, server only among them, come with #115.",
          "source": "../architecture.md §7.5, §7.6",
          "link": "../architecture.md#76-checks-and-messages"
        },
        {
          "id": "kinds-as-objects",
          "name": "The library's kinds of refusal as objects",
          "verdict": "declined",
          "why": "An exception can gather suppressed ones, so each refusal is an instance of its own.",
          "source": "plan.md §5.5",
          "link": "plan.md#55-the-kinds-of-refusal"
        },
        {
          "id": "message-alone",
          "name": "The exception's `message` alone, with no `reason` beside it",
          "verdict": "declined",
          "why": "An exception's `message` may be `null`. `reason` is never missing and never blank.",
          "source": "plan.md §5.4",
          "link": "plan.md#54-what-a-refusal-says"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`Denial` was built as an open class over `BotToolsException`, marked `@SupportedExtension`. It has no stack trace.",
            "state": "as-planned"
          },
          {
            "text": "`reason` was made the text for the person refused and the exception's message alike. A blank one is refused.",
            "state": "as-planned"
          },
          {
            "text": "`LevelNotMet`, `GrantUnknown`, `GuildOnly` and `OwnValueOnly` were built as final classes with public constructors.",
            "state": "as-planned"
          },
          {
            "text": "`Denial.LevelNotMet` keeps the level needed without its lock, and its text names Discord's permission. It refuses to be made for Everyone.",
            "state": "as-planned"
          },
          {
            "text": "`Denial.GrantUnknown` was given a text of its own, which says that it could not be checked, and takes what kept the grants from answering as its cause.",
            "state": "as-planned"
          },
          {
            "text": "`Denial.GuildOnly` was built with the text \"This can be used only in a server.\" and no level.",
            "state": "as-planned"
          },
          {
            "text": "No further kind was added. The four that remain of the phase design come with `command-checks` (#115).",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "`Denial` stands in `command.check`, and the decision stands there with it.",
            "why": "`Denial` carries an `Access` and the decision returns a `Denial`. With both in `command.check`, that package uses `command.access` and never the other way round.",
            "when": "#114 plan",
            "ref": "plan.md#53-where-the-decision-stands",
            "settles": {
              "option": "package-of-denial",
              "verdict": "accepted"
            }
          },
          {
            "what": "A refusal outside a server names the server and no level, as `Denial.GuildOnly`.",
            "why": "A refusal names a level only where holding it would let the person in.",
            "when": "#114 plan",
            "ref": "plan.md#55-the-kinds-of-refusal",
            "settles": {
              "option": "refusal-outside-a-server",
              "verdict": "accepted"
            }
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`Denial` is an open, stackless failure that a plugin adds kinds of its own to.",
            "ref": "plan.md#55-the-kinds-of-refusal",
            "excerpt": {
              "ref": "plan.md#55-the-kinds-of-refusal",
              "heading": "5.5 The kinds of refusal",
              "paragraph": "`Denial` is an open, stackless failure, a `BotToolsException`. A plugin adds kinds of its own by extending it. It can also be used directly, so the simplest refusal needs no class of its own. · The library's four kinds are final, with public constructors: a plugin can return them, and an application can test its own wording of them. They are classes and not objects, because an exception can gather suppressed ones. · `LevelNotMet` and `GrantUnknown` keep the level without its lock. They refuse `Access.Everyone`, locked or not, because everyone meets it. · A refusal names a level only where …",
              "hash": "ebd12e5f5285"
            }
          },
          {
            "text": "A refusal carries one English text for the person refused, which is also the exception's message.",
            "ref": "plan.md#54-what-a-refusal-says",
            "excerpt": {
              "ref": "plan.md#54-what-a-refusal-says",
              "heading": "5.4 What a refusal says",
              "paragraph": "`reason` is the text for the person refused, and `message` is the same text. `reason` is there beside `message` because an exception's `message` may be `null`; `reason` is never missing and never blank.",
              "hash": "7a5fb805e0cb"
            }
          },
          {
            "text": "The library's own four kinds are final, with public constructors.",
            "ref": "plan.md#55-the-kinds-of-refusal",
            "excerpt": {
              "ref": "plan.md#55-the-kinds-of-refusal",
              "heading": "5.5 The kinds of refusal",
              "paragraph": "`Denial` is an open, stackless failure, a `BotToolsException`. A plugin adds kinds of its own by extending it. It can also be used directly, so the simplest refusal needs no class of its own. · The library's four kinds are final, with public constructors: a plugin can return them, and an application can test its own wording of them. They are classes and not objects, because an exception can gather suppressed ones. · `LevelNotMet` and `GrantUnknown` keep the level without its lock. They refuse `Access.Everyone`, locked or not, because everyone meets it. · A refusal names a level only where …",
              "hash": "ebd12e5f5285"
            }
          },
          {
            "text": "`Denial.LevelNotMet` names the level needed, without its lock.",
            "ref": "plan.md#55-the-kinds-of-refusal",
            "excerpt": {
              "ref": "plan.md#55-the-kinds-of-refusal",
              "heading": "5.5 The kinds of refusal",
              "paragraph": "`Denial` is an open, stackless failure, a `BotToolsException`. A plugin adds kinds of its own by extending it. It can also be used directly, so the simplest refusal needs no class of its own. · The library's four kinds are final, with public constructors: a plugin can return them, and an application can test its own wording of them. They are classes and not objects, because an exception can gather suppressed ones. · `LevelNotMet` and `GrantUnknown` keep the level without its lock. They refuse `Access.Everyone`, locked or not, because everyone meets it. · A refusal names a level only where …",
              "hash": "ebd12e5f5285"
            }
          },
          {
            "text": "`Denial.GrantUnknown` keeps a grant that could not be checked apart from one that was not given.",
            "ref": "plan.md#55-the-kinds-of-refusal",
            "excerpt": {
              "ref": "plan.md#55-the-kinds-of-refusal",
              "heading": "5.5 The kinds of refusal",
              "paragraph": "`Denial` is an open, stackless failure, a `BotToolsException`. A plugin adds kinds of its own by extending it. It can also be used directly, so the simplest refusal needs no class of its own. · The library's four kinds are final, with public constructors: a plugin can return them, and an application can test its own wording of them. They are classes and not objects, because an exception can gather suppressed ones. · `LevelNotMet` and `GrantUnknown` keep the level without its lock. They refuse `Access.Everyone`, locked or not, because everyone meets it. · A refusal names a level only where …",
              "hash": "ebd12e5f5285"
            }
          },
          {
            "text": "A refusal outside a server is `Denial.GuildOnly`, which names no level.",
            "ref": "plan.md#55-the-kinds-of-refusal",
            "excerpt": {
              "ref": "plan.md#55-the-kinds-of-refusal",
              "heading": "5.5 The kinds of refusal",
              "paragraph": "`Denial` is an open, stackless failure, a `BotToolsException`. A plugin adds kinds of its own by extending it. It can also be used directly, so the simplest refusal needs no class of its own. · The library's four kinds are final, with public constructors: a plugin can return them, and an application can test its own wording of them. They are classes and not objects, because an exception can gather suppressed ones. · `LevelNotMet` and `GrantUnknown` keep the level without its lock. They refuse `Access.Everyone`, locked or not, because everyone meets it. · A refusal names a level only where …",
              "hash": "ebd12e5f5285"
            }
          },
          {
            "text": "The four other kinds of the phase design come with `command-checks` (#115).",
            "ref": "plan.md#55-the-kinds-of-refusal",
            "excerpt": {
              "ref": "plan.md#55-the-kinds-of-refusal",
              "heading": "5.5 The kinds of refusal",
              "paragraph": "`Denial` is an open, stackless failure, a `BotToolsException`. A plugin adds kinds of its own by extending it. It can also be used directly, so the simplest refusal needs no class of its own. · The library's four kinds are final, with public constructors: a plugin can return them, and an application can test its own wording of them. They are classes and not objects, because an exception can gather suppressed ones. · `LevelNotMet` and `GrantUnknown` keep the level without its lock. They refuse `Access.Everyone`, locked or not, because everyone meets it. · A refusal names a level only where …",
              "hash": "ebd12e5f5285"
            }
          }
        ],
        "defense": "One text serves the person refused and the log, so whoever reads the log sees what the person read. What only an operator should read goes in the cause or in a property of the kind. The plan settles the two choices that were open. `Denial` stands in `command.check`, together with the decision, so `command.access` never uses that package. A refusal outside a server names the server and no level, because no level would let the person in there. `GrantUnknown` and `OwnValueOnly` are two kinds more than the six the phase design lists.",
        "steps": [
          {
            "id": "s2.refusal",
            "what": "Add the open refusal with its one text, which cannot be blank.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/check/Denial.kt"
            ],
            "check": "`./gradlew :bottools-core:apiDump`, a review of the dump, then `./gradlew :bottools-core:check :bottools-data-sqlite:check`",
            "link": "plan.md#65-commandcheckdenialkt"
          },
          {
            "id": "s2.kinds",
            "what": "Add the four kinds, the two that name a level keeping it without its lock.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/check/Denial.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/access/Access.kt"
            ],
            "check": "`./gradlew :bottools-core:apiDump`, a review of the dump, then `./gradlew :bottools-core:check :bottools-data-sqlite:check`",
            "link": "plan.md#55-the-kinds-of-refusal"
          },
          {
            "id": "s2.tests",
            "what": "Test what a refusal carries, and the exact texts.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/check/DenialTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/check/DenialTextsDeterministicTest.kt"
            ],
            "check": "`./gradlew :bottools-core:apiDump`, a review of the dump, then `./gradlew :bottools-core:check :bottools-data-sqlite:check`",
            "link": "plan.md#denialtest-7-cases-s2"
          }
        ],
        "tests": [
          "component — `DenialTest` (new, 7 cases): the reason as the message, a plugin's own kind, no stack trace, and `Everyone` refused as a level",
          "deterministic — `DenialTextsDeterministicTest` (new, 4 cases, shared): the six texts"
        ],
        "risks": [
          "The names `Denial` and `reason`, the four kinds and their properties are fixed at the first release",
          "A plugin's own text is in English, also in a bot of another language: an application can word it only where it knows the type",
          "A later JDA could rename a permission: the exact texts then fail"
        ],
        "source": "plan.md §1, §5.3 to §5.5, §5.10, §6.3, §6.5, §8.3, §8.4, §9",
        "link": "plan.md#55-the-kinds-of-refusal"
      }
    },
    {
      "id": "another-persons-value",
      "group": "Code",
      "name": "The question of acting on another person's value",
      "system": "command-model",
      "where": "`bottools-core`: `com.spartanlabs.bottools.command.check`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing says who may read or change another person's value. The store tells a value of one server from a value that holds in every server, and it hands out either to any caller.",
        "evidence": [
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/KvOwner.kt:58` — a person's value in every server",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/KvOwner.kt:89` — a person's value in one server",
          "`../architecture.md:901` — the second question, asked once the target is known"
        ],
        "source": "../architecture.md §7.5",
        "link": "../architecture.md#75-access"
      },
      "options": [
        {
          "id": "second-question-same-decision",
          "name": "A second question, answered by the same decision",
          "verdict": "accepted",
          "why": "Everyone reads and changes their own value. Another member's value in this server is read by anyone unless it is hidden; to change it, or to read a hidden one, is asked as `Administrator` with the other person in the request. A value that holds in every server is changed by its owner alone.",
          "source": "../architecture.md §7.5",
          "link": "../architecture.md#75-access"
        },
        {
          "id": "grants-over-every-server",
          "name": "`AccessGrants` asked about a value that holds in every server",
          "verdict": "declined",
          "why": "One server would then open a value that reaches into all of them. That case is decided before the seam, so no grant reaches it.",
          "source": "../architecture.md §7.5",
          "link": "../architecture.md#75-access"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`mayRead` and `mayChange` were built on `AccessDecision`. They are given whose value it is, where it holds and whether it is hidden, and never the value.",
            "state": "as-planned"
          },
          {
            "text": "A person's own value passes, whatever the command's access is.",
            "state": "as-planned"
          },
          {
            "text": "A value that is not hidden is read by anyone who may run the command, whose own level is not asked again.",
            "state": "as-planned"
          },
          {
            "text": "Changing another member's value of the server, and reading a hidden one, were sent through the same decision as running a command, for the command's access made at least `Administrator`.",
            "state": "as-planned"
          },
          {
            "text": "The two accesses are combined, so the lock of the command holds for the value too.",
            "state": "as-planned"
          },
          {
            "text": "The request to the grants was given the person as its `valueOwner`, and `Administrator` as its access.",
            "state": "as-planned"
          },
          {
            "text": "A value that holds in every server was left to its owner alone to change, and to read where it is hidden. Administrators are refused too, and the grants are not asked.",
            "state": "as-planned"
          },
          {
            "text": "That refusal is `Denial.OwnValueOnly`, which was built with no level.",
            "state": "as-planned"
          },
          {
            "text": "A value of a server asked for in a direct message is refused first, with `Denial.GuildOnly`, its owner included.",
            "state": "as-planned"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`AccessDecision.mayRead` and `mayChange` decide over a person's value before it is read.",
            "ref": "plan.md#58-another-persons-value",
            "excerpt": {
              "ref": "plan.md#58-another-persons-value",
              "heading": "5.8 Another person's value",
              "paragraph": "`mayRead` and `mayChange` are asked for a command that the person may run; they do not ask its level again. The first line that applies holds:",
              "hash": "998c04f85a9f"
            }
          },
          {
            "text": "A person reads and changes their own value.",
            "ref": "plan.md#58-another-persons-value",
            "excerpt": {
              "ref": "plan.md#58-another-persons-value",
              "heading": "5.8 Another person's value",
              "paragraph": "`mayRead` and `mayChange` are asked for a command that the person may run; they do not ask its level again. The first line that applies holds:",
              "hash": "998c04f85a9f"
            }
          },
          {
            "text": "Anyone who may run the command reads a value that is not hidden.",
            "ref": "plan.md#58-another-persons-value",
            "excerpt": {
              "ref": "plan.md#58-another-persons-value",
              "heading": "5.8 Another person's value",
              "paragraph": "`mayRead` and `mayChange` are asked for a command that the person may run; they do not ask its level again. The first line that applies holds:",
              "hash": "998c04f85a9f"
            }
          },
          {
            "text": "Changing another member's value of the server, or reading a hidden one, is decided at Administrator.",
            "ref": "plan.md#58-another-persons-value",
            "excerpt": {
              "ref": "plan.md#58-another-persons-value",
              "heading": "5.8 Another person's value",
              "paragraph": "`mayRead` and `mayChange` are asked for a command that the person may run; they do not ask its level again. The first line that applies holds:",
              "hash": "998c04f85a9f"
            }
          },
          {
            "text": "That decision is locked where the command is locked.",
            "ref": "plan.md#58-another-persons-value",
            "excerpt": {
              "ref": "plan.md#58-another-persons-value",
              "heading": "5.8 Another person's value",
              "paragraph": "`mayRead` and `mayChange` are asked for a command that the person may run; they do not ask its level again. The first line that applies holds:",
              "hash": "998c04f85a9f"
            }
          },
          {
            "text": "The question to the grants then names the person whose value it is.",
            "ref": "plan.md#56-the-question-to-a-servers-grants",
            "excerpt": {
              "ref": "plan.md#56-the-question-to-a-servers-grants",
              "heading": "5.6 The question to a server's grants",
              "paragraph": "`AccessGrants` is a `fun interface` with one suspending function, from an `AccessRequest` to a `Result<Boolean>`. `AccessGrants.None` answers no to everything, and is what a bot without a permission system runs with. · It is asked only in a server, about a member who holds neither Administrator nor the permission of the level that is asked of them, on an access that is not locked. For a command that level is the command's own; for another person's value it is Administrator. · The request for a command carries the access as declared, which is never locked at that point, and no `valueOwner`. …",
              "hash": "c69a2774addb"
            }
          },
          {
            "text": "A value that holds in every server is changed, or read where it is hidden, by its owner alone.",
            "ref": "plan.md#58-another-persons-value",
            "excerpt": {
              "ref": "plan.md#58-another-persons-value",
              "heading": "5.8 Another person's value",
              "paragraph": "`mayRead` and `mayChange` are asked for a command that the person may run; they do not ask its level again. The first line that applies holds:",
              "hash": "998c04f85a9f"
            }
          },
          {
            "text": "`Denial.OwnValueOnly` refuses everyone else there, and names no level.",
            "ref": "plan.md#55-the-kinds-of-refusal",
            "excerpt": {
              "ref": "plan.md#55-the-kinds-of-refusal",
              "heading": "5.5 The kinds of refusal",
              "paragraph": "`Denial` is an open, stackless failure, a `BotToolsException`. A plugin adds kinds of its own by extending it. It can also be used directly, so the simplest refusal needs no class of its own. · The library's four kinds are final, with public constructors: a plugin can return them, and an application can test its own wording of them. They are classes and not objects, because an exception can gather suppressed ones. · `LevelNotMet` and `GrantUnknown` keep the level without its lock. They refuse `Access.Everyone`, locked or not, because everyone meets it. · A refusal names a level only where …",
              "hash": "ebd12e5f5285"
            }
          },
          {
            "text": "A value of a server is refused in a direct message, whoever asks.",
            "ref": "plan.md#58-another-persons-value",
            "excerpt": {
              "ref": "plan.md#58-another-persons-value",
              "heading": "5.8 Another person's value",
              "paragraph": "`mayRead` and `mayChange` are asked for a command that the person may run; they do not ask its level again. The first line that applies holds:",
              "hash": "998c04f85a9f"
            }
          }
        ],
        "defense": "The question is settled before anything is read, so a refusal does not show whether a value exists. Beyond a person's own values and what is shown to anyone, it ends in the same decision as running a command, asked at Administrator, so the lock and the grants work alike in both. A value that holds in every server is settled before the grants, so neither a server's grant nor an administrator reaches it.",
        "steps": [
          {
            "id": "s3.value",
            "what": "Add reading and changing another person's value to the decision, with what the value is.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/check/AccessDecision.kt"
            ],
            "check": "`./gradlew :bottools-core:check`, with the ABI dump unchanged since stage s2",
            "link": "plan.md#58-another-persons-value"
          },
          {
            "id": "s3.table",
            "what": "Test every row of the table, for each of the six accesses.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/check/PersonalValueDeterministicTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/command/check/Invokers.kt"
            ],
            "check": "`./gradlew :bottools-core:check`, with the ABI dump unchanged since stage s2",
            "link": "plan.md#personalvaluedeterministictest-5-cases-s3"
          }
        ],
        "tests": [
          "deterministic — `PersonalValueDeterministicTest` (new, 5 cases, shared): own and another's value, of this server and of every server, shown and hidden",
          "component — `AccessDecisionTest` (new, 12 cases, shared): what the grants are asked about a value, and that one which holds in every server is never asked about",
          "gating — `AccessGatingTest` (new, 3 cases, shared): a person changes their own value, and an administrator a member's"
        ],
        "risks": [
          "A value of another server, given as one of this server, gets a wrong answer and no error: #119 refuses such a value before it asks",
          "Both questions are for a command that the person may run, and do not ask its level again"
        ],
        "source": "plan.md §5.6, §5.8, §6.8, §8.2 to §8.4, §9, §11",
        "link": "plan.md#58-another-persons-value"
      }
    },
    {
      "id": "decision-table",
      "group": "Tests",
      "name": "The decision as a table",
      "system": "command-model",
      "where": "`bottools-core` tests",
      "gap": {
        "kind": "missing",
        "summary": "No test holds who may run a command, since nothing decides it. The tests of `Access` cover its values, its text and how two of them combine.",
        "evidence": [
          "`bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/access/AccessCombinationDeterministicTest.kt:16` — how two accesses combine, as a table",
          "`bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/access/AccessTest.kt` — the values themselves",
          "`../architecture.md:1924` — the decision as a table, in this unit's scope"
        ],
        "source": "../architecture.md §13.1",
        "link": "../architecture.md#131-the-units"
      },
      "options": [
        {
          "id": "decision-as-a-table",
          "name": "Every case of the decision in one table, with no test double",
          "verdict": "accepted",
          "why": "The decision takes a place, permissions and roles as plain values, so a test needs neither Discord nor JDA's events.",
          "source": "../architecture.md §7.17",
          "link": "../architecture.md#717-the-fake-context-and-the-tests"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`AccessDecisionDeterministicTest` was written with one case, over a table by hand of six accesses against five invokers.",
            "state": "as-planned"
          },
          {
            "text": "`PersonalValueDeterministicTest` was written with five cases, each run for all six accesses.",
            "state": "as-planned"
          },
          {
            "text": "`DenialTextsDeterministicTest` was written with four cases, which hold the six texts word for word.",
            "state": "as-planned"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "One deterministic case holds a table, written by hand, of six accesses against five invokers.",
            "ref": "plan.md#accessdecisiondeterministictest-1-case-s3",
            "label": "§8.4",
            "excerpt": {
              "ref": "plan.md#accessdecisiondeterministictest-1-case-s3",
              "heading": "`AccessDecisionDeterministicTest` (1 case, s3)",
              "paragraph": "`deterministic/bottools/command/check/AccessDecisionDeterministicTest.kt`. KDoc: \"Deterministic tests - who may run a command with the default grants.\" The class holds this table by hand, in the manner of `AccessCombinationDeterministicTest`, with a comment that E, M and A are the levels and L a lock. Its one case, `every access meets every invoker as the table says`, asserts that `runOutcomes()` is the table:",
              "hash": "e23057c4e708"
            }
          },
          {
            "text": "Five deterministic cases hold the table of another person's value, for each of the six accesses.",
            "ref": "plan.md#personalvaluedeterministictest-5-cases-s3",
            "label": "§8.4",
            "excerpt": {
              "ref": "plan.md#personalvaluedeterministictest-5-cases-s3",
              "heading": "`PersonalValueDeterministicTest` (5 cases, s3)",
              "paragraph": "`deterministic/bottools/command/check/PersonalValueDeterministicTest.kt`. KDoc: \"Deterministic tests - who may read and change another person's value with the default grants.\" Each case runs a row of §5.8 for each of the six accesses, since the answer is the same whatever the command's own.",
              "hash": "d3453fe5c70c"
            }
          },
          {
            "text": "Four deterministic cases hold the exact texts of the refusals.",
            "ref": "plan.md#denialtextsdeterministictest-4-cases-s2",
            "label": "§8.4",
            "excerpt": {
              "ref": "plan.md#denialtextsdeterministictest-4-cases-s2",
              "heading": "`DenialTextsDeterministicTest` (4 cases, s2)",
              "paragraph": "`deterministic/bottools/command/check/DenialTextsDeterministicTest.kt`. KDoc: \"Deterministic tests - the exact text of each refusal.\" Each case asserts `reason` and `message`.",
              "hash": "026e45edd172"
            }
          }
        ],
        "defense": "The decision takes plain values, so its tables need no Discord and no mock. The table of who may run a command is written by hand and not computed, so a mistake in the code cannot repeat itself in what the test expects. The answers about another person's value are the same whatever the command's own access, which is why each case runs all six.",
        "steps": [
          {
            "id": "s2.tests",
            "what": "Hold the exact text of each refusal.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/check/DenialTextsDeterministicTest.kt"
            ],
            "check": "`./gradlew :bottools-core:apiDump`, a review of the dump, then `./gradlew :bottools-core:check :bottools-data-sqlite:check`",
            "link": "plan.md#denialtextsdeterministictest-4-cases-s2"
          },
          {
            "id": "s3.table",
            "what": "Write both tables, over invokers, accesses and values that the tests of the stage share.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/check/AccessDecisionDeterministicTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/check/PersonalValueDeterministicTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/command/check/Invokers.kt"
            ],
            "check": "`./gradlew :bottools-core:check`, with the ABI dump unchanged since stage s2",
            "link": "plan.md#84-deterministic-set"
          }
        ],
        "tests": [
          "deterministic — `AccessDecisionDeterministicTest` (new, 1 case)",
          "deterministic — `PersonalValueDeterministicTest` (new, 5 cases)",
          "deterministic — `DenialTextsDeterministicTest` (new, 4 cases)"
        ],
        "risks": [
          "The tables hold the decision for what it is given. How a real member's permissions reach it is for #121 to test"
        ],
        "source": "plan.md §8.1, §8.4, §8.6",
        "link": "plan.md#84-deterministic-set"
      }
    },
    {
      "id": "three-grants",
      "group": "Tests",
      "name": "Three implementations of `AccessGrants`",
      "system": "command-model",
      "where": "`bottools-core` tests",
      "gap": {
        "kind": "missing",
        "summary": "Nothing shows that a replaced `AccessGrants` can only add access. That rule is what makes the seam safe to hand to a consumer, and a faulty implementation is the case that would break it.",
        "evidence": [
          "`../architecture.md:1924` — the three implementations, in this unit's scope",
          "`../architecture.md:2033` — the risk: a replacement shuts someone out or opens too much"
        ],
        "source": "../architecture.md §13.1",
        "link": "../architecture.md#131-the-units"
      },
      "options": [
        {
          "id": "fails-grants-refuses",
          "name": "One that fails, one that grants everything and one that refuses everything",
          "verdict": "accepted",
          "why": "With each of them an administrator still passes and a locked command stays closed.",
          "source": "../architecture.md §13.1",
          "link": "../architecture.md#131-the-units"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "Grants that refuse everything were compared with the default over the whole table, and the answers are the same.",
            "state": "as-planned"
          },
          {
            "text": "Grants that say yes to everything were held to change the five cells in which they are asked, and no other.",
            "state": "as-planned"
          },
          {
            "text": "Grants that fail were held to turn the same five cells into a grant that could not be checked. Two cases more than planned hold that an `Error`, thrown or returned in a failure, comes out of the call and becomes no refusal.",
            "state": "amended"
          },
          {
            "text": "Grants that record their questions were asked in those five cells alone, over the whole table.",
            "state": "as-planned"
          },
          {
            "text": "A case of `AccessGatingTest` holds that a grant lets a member in, and never into the same command locked.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "`AccessDecisionTest` has 14 cases, not 12, so `bottools-core` gains 41 cases and not 39. The two more hold that an `Error` which the grants throw, or return in a failure, comes out of the call as it was.",
            "why": "The plan asks for a test of each part of the design, and no case showed that an `Error` passes through the decision.",
            "when": "Implementation, after stage `s3`",
            "ref": "58dc692",
            "link": "final-implementation.md#the-tests-hold-more-than-the-plan-lists"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "An implementation that refuses everything answers as the default does.",
            "ref": "plan.md#accessdecisiontest-12-cases-s3",
            "label": "§8.3",
            "excerpt": {
              "ref": "plan.md#accessdecisiontest-12-cases-s3",
              "heading": "`AccessDecisionTest` (12 cases, s3)",
              "paragraph": "`component/bottools/command/check/AccessDecisionTest.kt`. KDoc: \"Component tests - the decision with implementations of the grants: what each can change, and what it is asked.\" The five cells in which the grants are asked are `M` with `nothing` and `every other`, and `A` with `nothing`, `every other` and `manage server`. A case that names no access and no invoker asks `mayRun` with `Access.Manager` for `member()`.",
              "hash": "3b6a1929f1e2"
            }
          },
          {
            "text": "An implementation that grants everything changes the five cells in which it is asked, and no other.",
            "ref": "plan.md#accessdecisiontest-12-cases-s3",
            "label": "§8.3",
            "excerpt": {
              "ref": "plan.md#accessdecisiontest-12-cases-s3",
              "heading": "`AccessDecisionTest` (12 cases, s3)",
              "paragraph": "`component/bottools/command/check/AccessDecisionTest.kt`. KDoc: \"Component tests - the decision with implementations of the grants: what each can change, and what it is asked.\" The five cells in which the grants are asked are `M` with `nothing` and `every other`, and `A` with `nothing`, `every other` and `manage server`. A case that names no access and no invoker asks `mayRun` with `Access.Manager` for `member()`.",
              "hash": "3b6a1929f1e2"
            }
          },
          {
            "text": "An implementation that fails turns the same five cells into a grant that could not be checked.",
            "ref": "plan.md#accessdecisiontest-12-cases-s3",
            "label": "§8.3",
            "excerpt": {
              "ref": "plan.md#accessdecisiontest-12-cases-s3",
              "heading": "`AccessDecisionTest` (12 cases, s3)",
              "paragraph": "`component/bottools/command/check/AccessDecisionTest.kt`. KDoc: \"Component tests - the decision with implementations of the grants: what each can change, and what it is asked.\" The five cells in which the grants are asked are `M` with `nothing` and `every other`, and `A` with `nothing`, `every other` and `manage server`. A case that names no access and no invoker asks `mayRun` with `Access.Manager` for `member()`.",
              "hash": "3b6a1929f1e2"
            }
          },
          {
            "text": "An implementation that records its questions shows that it is asked in those five cells alone.",
            "ref": "plan.md#accessdecisiontest-12-cases-s3",
            "label": "§8.3",
            "excerpt": {
              "ref": "plan.md#accessdecisiontest-12-cases-s3",
              "heading": "`AccessDecisionTest` (12 cases, s3)",
              "paragraph": "`component/bottools/command/check/AccessDecisionTest.kt`. KDoc: \"Component tests - the decision with implementations of the grants: what each can change, and what it is asked.\" The five cells in which the grants are asked are `M` with `nothing` and `every other`, and `A` with `nothing`, `every other` and `manage server`. A case that names no access and no invoker asks `mayRun` with `Access.Manager` for `member()`.",
              "hash": "3b6a1929f1e2"
            }
          },
          {
            "text": "A gating case holds that a grant lets a member in, and never into a locked command.",
            "ref": "plan.md#82-gating-set",
            "excerpt": {
              "ref": "plan.md#82-gating-set",
              "heading": "8.2 Gating set",
              "paragraph": "`gating/bottools/command/check/AccessGatingTest.kt` (s3, 3 cases). KDoc: \"Gating tests - the smoke cases of who may run a command, and who may act on another person's value.\"",
              "hash": "7ae4f4141d44"
            }
          }
        ],
        "defense": "Each implementation runs against the same 30 cells of access and invoker, and its outcomes are compared with those of the default. Five cells are those in which the grants are asked: a member below the level of an unlocked command, in a server. That no other cell moves shows that a replacement can neither shut an administrator out nor open a locked command or anything in a direct message.",
        "steps": [
          {
            "id": "s3.grants",
            "what": "Run the decision with grants that refuse everything, grant everything and fail, and record what they are asked.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/check/AccessDecisionTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/command/check/Invokers.kt"
            ],
            "check": "`./gradlew :bottools-core:check`, with the ABI dump unchanged since stage s2",
            "link": "plan.md#accessdecisiontest-12-cases-s3"
          },
          {
            "id": "s3.smoke",
            "what": "Add the smoke case of a grant against a locked command.",
            "files": [
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/command/check/AccessGatingTest.kt"
            ],
            "check": "`./gradlew :bottools-core:check`, with the ABI dump unchanged since stage s2",
            "link": "plan.md#82-gating-set"
          }
        ],
        "tests": [
          "component — `AccessDecisionTest` (new, 12 cases)",
          "gating — `AccessGatingTest` (new, 3 cases, shared): a grant lets a member in, and never into a locked command"
        ],
        "risks": [
          "The tests show what an implementation cannot change. What it hands out within its question, other members' values among it, is its own to get right"
        ],
        "source": "plan.md §1, §8.1 to §8.3, §9",
        "link": "plan.md#83-component-set"
      }
    },
    {
      "id": "readme-changelog",
      "group": "Documents",
      "name": "The README and the changelog",
      "system": "command-model",
      "where": "`README.md` · `CHANGELOG.md`",
      "gap": {
        "kind": "missing",
        "summary": "Both files say that a command states its `Access`, and neither says who then passes. Every unit updates both for what it adds.",
        "evidence": [
          "`README.md:39` — a command can state its `Access`, with no word on the decision",
          "`CHANGELOG.md:133` — the unreleased entry on the definitions, which says how accesses combine",
          "`../architecture.md:1915` — every unit updates both files"
        ],
        "source": "../architecture.md §13.1",
        "link": "../architecture.md#131-the-units"
      },
      "options": [
        {
          "id": "readme-changelog-updated",
          "name": "`README.md` and `CHANGELOG.md` updated for the decision, the seam and the refusal",
          "verdict": "accepted",
          "source": "../architecture.md §13.1",
          "link": "../architecture.md#131-the-units"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The README was given what each is for: `Denial` says why someone may not do something, in a text for the person refused, and `AccessGrants` asks whether a server has granted a command to a member who does not meet its level.",
            "state": "as-planned"
          },
          {
            "text": "The README was made to say that `AccessGrants` is Experimental, and that nothing asks it yet.",
            "state": "as-planned"
          },
          {
            "text": "One entry was added under Unreleased. It names who may run a command as the fourth part of the command model, and says who passes each level, what a grant can never open and which kinds of refusal there are.",
            "state": "as-planned"
          },
          {
            "text": "The module table of the contributing guide was given all three, in the plan's words.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "The changelog differs from the plan's text in one place. Of a value that holds in every server it says that changing it, and reading it where it is hidden, are its person's alone. The plan's text says that the value itself is.",
            "why": "Anyone may read a value that is not hidden, one that holds in every server too.",
            "when": "Document, the README and the changelog",
            "ref": "3fb790c",
            "link": "final-implementation.md#the-kdoc-says-more"
          },
          {
            "what": "The KDoc says more than the plan's text. `AccessGrants` says that an exception refuses while an `Error` passes through, and that each question is asked once. `AccessRequest.roles` says that whoever makes the request leaves out `@everyone`, because it is not removed there.",
            "why": "The KDoc states what the code does, and no more. An `Error` does not become a refusal, and the constructor of `AccessRequest` checks no role.",
            "when": "Document, reconciling the documentation",
            "ref": "f0d66d1",
            "link": "final-implementation.md#the-kdoc-says-more"
          },
          {
            "what": "The KDoc of `AccessDecision` has a diagram of the call to the grants and what comes of it, which the plan's text has not.",
            "why": "The call suspends and can end in five ways, which a picture shows at a glance.",
            "when": "Document, reconciling the documentation",
            "ref": "5b77c21",
            "link": "final-implementation.md#the-kdoc-says-more"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The README says what `Denial` and `AccessGrants` are for.",
            "ref": "plan.md#619-readmemd",
            "excerpt": {
              "ref": "plan.md#619-readmemd",
              "heading": "6.19 `README.md`",
              "paragraph": "After \"…which receives a `CommandContext`, or a `GuildCommandContext` in a server-only leaf.\" (`:41`) and before \"A seam an application may implement…\":",
              "hash": "966056c33d63"
            }
          },
          {
            "text": "The README says that nothing asks the grants yet.",
            "ref": "plan.md#619-readmemd",
            "excerpt": {
              "ref": "plan.md#619-readmemd",
              "heading": "6.19 `README.md`",
              "paragraph": "After \"…which receives a `CommandContext`, or a `GuildCommandContext` in a server-only leaf.\" (`:41`) and before \"A seam an application may implement…\":",
              "hash": "966056c33d63"
            }
          },
          {
            "text": "The changelog lists who may run a command as the fourth part of the command model.",
            "ref": "plan.md#620-changelogmd",
            "excerpt": {
              "ref": "plan.md#620-changelogmd",
              "heading": "6.20 `CHANGELOG.md`",
              "paragraph": "The last entry of `[Unreleased]`, `### Added`, after the entry on Discord's rules:",
              "hash": "59f7afc68c8d"
            }
          },
          {
            "text": "The module table of CONTRIBUTING names the decision, the question to the grants and the refusal.",
            "ref": "plan.md#618-contributingmd",
            "excerpt": {
              "ref": "plan.md#618-contributingmd",
              "heading": "6.18 `CONTRIBUTING.md`",
              "paragraph": "In the row of `bottools-core` of the module table (`:63`), the \"Contents today\" cell ends:",
              "hash": "6f7ee2a31571"
            }
          }
        ],
        "defense": "The refusal is for a plugin to extend and the question to the grants for an application to answer, so the README says what each is for, and that nothing asks the grants yet. The changelog says who passes each level and what a grant can never open. The contributing guide joins them, because its module table lists what `bottools-core` holds.",
        "steps": [
          {
            "id": "s3.contributing",
            "what": "Name the decision, the question to the grants and the refusal in the module table.",
            "files": [
              "CONTRIBUTING.md"
            ],
            "check": "`./gradlew :bottools-core:check`, with the ABI dump unchanged since stage s2",
            "link": "plan.md#618-contributingmd"
          },
          {
            "id": "documents",
            "what": "Bring the README and the changelog to the text the plan gives, once the last stage is done.",
            "files": [
              "README.md",
              "CHANGELOG.md"
            ],
            "check": "read against the plan's text and the code as built",
            "link": "plan.md#619-readmemd"
          }
        ],
        "tests": [],
        "risks": [
          "The later units change the same three files, so each lands on top of the one before it",
          "How the documents read is not tested"
        ],
        "source": "plan.md §5.11, §6.18 to §6.20, §7, §11",
        "link": "plan.md#619-readmemd"
      }
    },
    {
      "id": "abi-dump-and-version",
      "group": "Release",
      "name": "The ABI dump and the version",
      "system": "command-model",
      "where": "`bottools-core/api/bottools-core.api` · `gradle.properties`",
      "gap": {
        "kind": "missing",
        "summary": "The dump holds `Access` alone of what this unit completes. `Denial` is new public surface and joins it. `AccessGrants` and `AccessRequest` are Experimental, and the dump leaves such declarations out.",
        "evidence": [
          "`bottools-core/api/bottools-core.api:105` — `Access`, with `locked()` and its three values",
          "`build-logic/src/main/kotlin/BotToolsBuild.kt:18` — the marker of the Experimental declarations",
          "`../consequences.md:36` — declarations behind it stay out of the dump",
          "`gradle.properties:3` — the version, `1.0.0-SNAPSHOT`"
        ],
        "source": "../architecture.md §10",
        "link": "../architecture.md#10-extension-and-stability"
      },
      "options": [
        {
          "id": "dump-renewed-version-kept",
          "name": "The dump renewed for the public declarations that are not Experimental, the version kept",
          "verdict": "accepted",
          "why": "The decision is internal and gives the dump no line. Units that touch the dump land one after the other, and this one follows #113.",
          "source": "../architecture.md §13.1",
          "link": "../architecture.md#131-the-units"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The dump gained the 24 lines of `Denial` and its four kinds, from 1129 lines to 1153, and lost none.",
            "state": "as-planned"
          },
          {
            "text": "Neither `AccessGrants`, its companion nor `AccessRequest` stands in the dump.",
            "state": "as-planned"
          },
          {
            "text": "The version was left at `1.0.0-SNAPSHOT`, and this change publishes nothing.",
            "state": "as-planned"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The ABI dump gains exactly the 24 lines of `Denial` and its four kinds.",
            "ref": "plan.md#66-bottools-coreapibottools-coreapi",
            "excerpt": {
              "ref": "plan.md#66-bottools-coreapibottools-coreapi",
              "heading": "6.6 `bottools-core/api/bottools-core.api`",
              "paragraph": "Regenerated by `apiDump`. It gains exactly these lines, the blank ones included, after the block of `Access$Companion`: 24 lines, so 1129 becomes 1153. Nothing Experimental appears in it.",
              "hash": "3898975d7656"
            }
          },
          {
            "text": "The Experimental types stay out of the dump, the companion of `AccessGrants` included.",
            "ref": "plan.md#62-commandaccessaccessgrantskt",
            "excerpt": {
              "ref": "plan.md#62-commandaccessaccessgrantskt",
              "heading": "6.2 `command/access/AccessGrants.kt`",
              "paragraph": "New. The one question that can be replaced.",
              "hash": "0c6489d4df72"
            }
          },
          {
            "text": "The version stays `1.0.0-SNAPSHOT`, and nothing is published.",
            "ref": "plan.md#association",
            "excerpt": {
              "ref": "plan.md#association",
              "heading": "Association",
              "paragraph": "Covers: SpartanLaboratories/KotlinBottools#114, *\"Phase 3 · 5 — Who may run a command: the decision, the lock and the grants seam\"*, a sub-issue of #5, *\"Phase 3 — Command model: definitions, validation, typed invocation, dispatch and help\"*, which is a sub-issue of #1. · Architecture: `../architecture.md`, unit `command-access` (§13.1, row 5), with the system it implements in §7.5, the refusal as data in §7.6, the packages in §5.1, the contracts with the other units in §13.2 and the route in §13.5. §13.3 assigns this unit no criterion of the phase; it answers what §1.1 asks about who may run …",
              "hash": "76cf912f463a"
            }
          }
        ],
        "defense": "`Denial` and its kinds are the only new surface that a consumer can use without opting in, so the dump gains their lines alone and loses none. The plan's main code was built in a copy of the repository, and the dump gained these 24 lines and no other. Without the Experimental marker on its companion, `AccessGrants` would have put four lines there. Nothing is published, so the version has no reason to move.",
        "steps": [
          {
            "id": "s2.dump",
            "what": "Renew the dump with the refusal and its kinds, from 1129 lines to 1153, and review it.",
            "files": [
              "bottools-core/api/bottools-core.api"
            ],
            "check": "`./gradlew :bottools-core:apiDump`, a review of the dump, then `./gradlew :bottools-core:check :bottools-data-sqlite:check`",
            "link": "plan.md#66-bottools-coreapibottools-coreapi"
          },
          {
            "id": "s4.modules",
            "what": "Check the two modules that the change reaches.",
            "files": [],
            "check": "`./gradlew :bottools-core:check :bottools-data-sqlite:check`",
            "link": "plan.md#86-what-to-run-r-1025"
          },
          {
            "id": "s4.reference",
            "what": "Check the umbrella's jars and the aggregated API reference with the new package in them.",
            "files": [],
            "check": "`./gradlew :bottools:verifyUmbrellaSourcesJar :bottools:verifyUmbrellaJavadocJar dokkaGeneratePublicationHtml verifyDocsAggregate`",
            "link": "plan.md#86-what-to-run-r-1025"
          }
        ],
        "tests": [],
        "risks": [
          "The names in the dump are fixed for good at the first release"
        ],
        "source": "plan.md §2.3, §5.10, §5.11, §6.2, §6.6, §8.6, §9",
        "link": "plan.md#66-bottools-coreapibottools-coreapi"
      }
    },
    {
      "id": "what-asks-the-decision",
      "group": "Left for later",
      "name": "What asks the decision, and what answers `AccessGrants`",
      "system": "command-model",
      "where": "`bottools-core`: `com.spartanlabs.bottools.command` · the bot runtime",
      "gap": {
        "kind": "missing",
        "summary": "Nothing runs a command yet, so nothing asks the decision when this unit lands. No bot can install an `AccessGrants`, and no server has a grant to give.",
        "evidence": [
          "`README.md:32` — nothing registers or runs a command yet",
          "`../architecture.md:1961` — the units that rely on the decision",
          "`../architecture.md:327` — the permission system, an issue of its own"
        ],
        "source": "../architecture.md §13.2",
        "link": "../architecture.md#132-the-contracts-between-the-units"
      },
      "options": [
        {
          "id": "with-later-work",
          "name": "Left to the work that brings each: the checks (#115), the context's access question (#119), the dispatcher (#120), a member's permissions from JDA's events (#121), help (#123), a person's own setting (#125), suggestions (#126), component routes (#128), the bot runtime (#7) and per-server permissions (#131)",
          "verdict": "accepted",
          "why": "Each asks the one function, feeds it or answers its one question, and none decides again.",
          "source": "../architecture.md §13.2",
          "link": "../architecture.md#132-the-contracts-between-the-units"
        },
        {
          "id": "narrowing-and-other-permissions",
          "name": "Another Discord permission as an access, a server that narrows a command, and administrators who hand on their reach over members' values",
          "verdict": "declined",
          "why": "The three belong to per-server permissions (#131), whose design settles them. Until then another permission is a check.",
          "source": "../architecture.md §4",
          "link": "../architecture.md#4-non-goals"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "No call before a command runs was added, and only the tests ask the decision. #120 asks it before it binds a command's options, and logs a failing implementation of the grants.",
            "state": "as-planned",
            "ref": "consequences.md#5-known-gaps",
            "excerpt": {
              "ref": "consequences.md#5-known-gaps",
              "heading": "5. Known gaps",
              "paragraph": "Nothing asks the decision yet. Until #120, no handler runs outside the tests. Until #121, the roles and the permissions that it is given are those a test states, and no real member's (plan §8.6). · Nothing logs a failing implementation of the grants until #120. The failure is the cause of the refusal (plan §5.12). · An implementation that looks at the path alone hands out the reach over other members' values with a command it grants. The documentation of both types says so, and nothing enforces it (plan §9). · An implementation that waits holds up the answer, because no time limit is set …",
              "hash": "73058d998231"
            }
          },
          {
            "text": "No question for a handler to put was added. #119 brings it, and refuses a value of another server before it asks.",
            "state": "as-planned",
            "ref": "consequences.md#4-sibling-units-and-neighbouring-issues",
            "excerpt": {
              "ref": "consequences.md#4-sibling-units-and-neighbouring-issues",
              "heading": "4. Sibling units and neighbouring issues",
              "paragraph": "What the change takes from other units, and what it provides to each of them, is in plan §11, signature by signature.",
              "hash": "deb02e087ded"
            }
          },
          {
            "text": "None of the three was added. Help (#123) asks for each command of a page, suggestions (#126) at each request and component routes (#128) at each click.",
            "state": "as-planned",
            "ref": "consequences.md#4-sibling-units-and-neighbouring-issues",
            "excerpt": {
              "ref": "consequences.md#4-sibling-units-and-neighbouring-issues",
              "heading": "4. Sibling units and neighbouring issues",
              "paragraph": "What the change takes from other units, and what it provides to each of them, is in plan §11, signature by signature.",
              "hash": "deb02e087ded"
            }
          },
          {
            "text": "No check and no cooldown was added. #115 brings them with the four kinds of refusal that remain, and its server-only check refuses with the `Denial.GuildOnly` built here.",
            "state": "as-planned",
            "ref": "consequences.md#4-sibling-units-and-neighbouring-issues",
            "excerpt": {
              "ref": "consequences.md#4-sibling-units-and-neighbouring-issues",
              "heading": "4. Sibling units and neighbouring issues",
              "paragraph": "What the change takes from other units, and what it provides to each of them, is in plan §11, signature by signature.",
              "hash": "deb02e087ded"
            }
          },
          {
            "text": "Nothing was added that reads a member from JDA, so the roles and permissions the decision is given are those a test states. #121 takes them from the member's permissions in the server, never those in a channel.",
            "state": "as-planned",
            "ref": "consequences.md#5-known-gaps",
            "excerpt": {
              "ref": "consequences.md#5-known-gaps",
              "heading": "5. Known gaps",
              "paragraph": "Nothing asks the decision yet. Until #120, no handler runs outside the tests. Until #121, the roles and the permissions that it is given are those a test states, and no real member's (plan §8.6). · Nothing logs a failing implementation of the grants until #120. The failure is the cause of the refusal (plan §5.12). · An implementation that looks at the path alone hands out the reach over other members' values with a command it grants. The documentation of both types says so, and nothing enforces it (plan §9). · An implementation that waits holds up the answer, because no time limit is set …",
              "hash": "73058d998231"
            }
          },
          {
            "text": "No way to install an implementation was added. #7 makes the one `AccessDecision`, with the implementation an application installs or with `AccessGrants.None`.",
            "state": "as-planned",
            "ref": "consequences.md#4-sibling-units-and-neighbouring-issues",
            "excerpt": {
              "ref": "consequences.md#4-sibling-units-and-neighbouring-issues",
              "heading": "4. Sibling units and neighbouring issues",
              "paragraph": "What the change takes from other units, and what it provides to each of them, is in plan §11, signature by signature.",
              "hash": "deb02e087ded"
            }
          },
          {
            "text": "No grant is stored. #131 implements `AccessGrants` and has to look at `valueOwner`. Keeping an answer, limiting the time of a question and asking again after a failure are left to it too.",
            "state": "as-planned",
            "ref": "consequences.md#4-sibling-units-and-neighbouring-issues",
            "excerpt": {
              "ref": "consequences.md#4-sibling-units-and-neighbouring-issues",
              "heading": "4. Sibling units and neighbouring issues",
              "paragraph": "What the change takes from other units, and what it provides to each of them, is in plan §11, signature by signature.",
              "hash": "deb02e087ded"
            }
          }
        ]
      },
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "Asking before a command runs stays with `command-dispatcher` (#120).",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "Each with its owner, where it has one:",
              "hash": "4556c7e930a6"
            }
          },
          {
            "text": "The question that a handler puts about another person's value stays with `command-context` (#119).",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "Each with its owner, where it has one:",
              "hash": "4556c7e930a6"
            }
          },
          {
            "text": "Help (#123), suggestions (#126) and component routes (#128) ask the decision in units of their own.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "Each with its owner, where it has one:",
              "hash": "4556c7e930a6"
            }
          },
          {
            "text": "The checks before a handler, with their kinds of refusal and the cooldown, stay with `command-checks` (#115).",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "Each with its owner, where it has one:",
              "hash": "4556c7e930a6"
            }
          },
          {
            "text": "Reading a member's roles and permissions from JDA stays with `jda-adapters` (#121).",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "Each with its owner, where it has one:",
              "hash": "4556c7e930a6"
            }
          },
          {
            "text": "Installing an implementation of the grants stays with the bot runtime (#7).",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "Each with its owner, where it has one:",
              "hash": "4556c7e930a6"
            }
          },
          {
            "text": "Storing a server's grants stays with the permission system (#131).",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "Each with its owner, where it has one:",
              "hash": "4556c7e930a6"
            }
          }
        ],
        "defense": "Each of these needs something that does not exist yet: a dispatcher, a context, an adapter over JDA's events, a runtime or a store of grants. What this change gives them is one function to ask, one value that says who asks, and one question to answer. `command-checks` (#115) and `command-context` (#119) wait for no other unit that is still open.",
        "steps": [],
        "tests": [],
        "risks": [
          "The permission system (#131) has to look at `valueOwner`, or a member granted a command can change other members' values in it",
          "What stands for a path in a menu's entry (#127) and in a component's route (#128) is not settled: `AccessRequest` is Experimental, so it can change for them"
        ],
        "source": "plan.md §3, §4, §9, §11, §12",
        "link": "plan.md#4-non-goals"
      }
    }
  ],
  "impact": {
    "basis": "plan",
    "summary": "`bottools-core` gains the one internal decision of who may run a command and who may act on another person's value. In public it gains `Denial`, the refusal, with four kinds, and the Experimental question to a server's grants. The ABI dump gains 24 lines and loses none. Nothing that runs today behaves otherwise, and what is registered with Discord stays the same. Nothing asks the decision until the dispatcher (#120), nothing is published, and the version stays `1.0.0-SNAPSHOT`.",
    "release": {
      "bump": "none",
      "version": "1.0.0-SNAPSHOT",
      "unreleased": true,
      "note": "`bottools-core` has never been released: the refusal and the question to the grants reach consumers with its first release, and this change publishes nothing"
    },
    "none": null,
    "downstream": [
      {
        "who": "`bottools-core`",
        "kind": "artifact",
        "effect": "additive",
        "system": "command-model",
        "summary": "Its public API gains `Denial` with four kinds, in the new package `com.spartanlabs.bottools.command.check`, and no signature changes. `AccessGrants` and `AccessRequest` are Experimental, so the ABI dump leaves them out.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "The umbrella `bottools` and the project site",
        "kind": "artifact",
        "effect": "additive",
        "system": "command-model",
        "summary": "The umbrella's sources jar and javadoc jar gain the new files and pages. The aggregated API reference gains them with the site's next deployment.",
        "link": "consequences.md#22-github"
      },
      {
        "who": "The later units of the command model (#115 to #130)",
        "kind": "system",
        "effect": "additive",
        "system": "command-model",
        "summary": "`command-checks` (#115) and `command-context` (#119), which this unit alone still blocks, stop waiting. The dispatcher (#120), help (#123), suggestions (#126) and component routes (#128) get one decision to ask.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "Per-server permissions (#131)",
        "kind": "system",
        "effect": "additive",
        "system": null,
        "summary": "It has the one question that it implements, `AccessGrants`.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The bot runtime (#7)",
        "kind": "system",
        "effect": "additive",
        "system": null,
        "summary": "It makes the one decision, with the implementation of the grants that an application installs, or with the default, which grants nothing.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The stats framework (#10) and the plugins (#11 to #15)",
        "kind": "consumer",
        "effect": "additive",
        "system": null,
        "summary": "Each can refuse in its own words with a `Denial`, beside the access that each of its commands declares.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The `mapFailure` helper (#134)",
        "kind": "system",
        "effect": "additive",
        "system": null,
        "summary": "It gets a third place that it can serve: the decision makes a `GrantUnknown` of what kept the grants from answering.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      }
    ],
    "adaptation": [
      {
        "who": "Per-server permissions (#131)",
        "need": "required",
        "system": null,
        "summary": "Implement `AccessGrants` and look at `valueOwner`, or a member whom a server grants a command can change other members' values in it as well. With it both types leave the Experimental tier.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The dispatcher (#120)",
        "need": "required",
        "system": "command-model",
        "summary": "Ask the decision before a command's options are bound. Log a `GrantUnknown` with its cause as a named event, with its row in `docs/logging-events.md`.",
        "link": "consequences.md#6-follow-ups"
      },
      {
        "who": "The context (#119)",
        "need": "required",
        "system": "command-model",
        "summary": "Ask about another person's value, and refuse a value of a server other than the invocation's before asking. Word the library's kinds of refusal by their type, and show the text of any other.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The checks (#115)",
        "need": "required",
        "system": "command-model",
        "summary": "Add the four kinds of refusal that remain of the phase design's six. The check `GuildOnly` refuses with `Denial.GuildOnly`.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The JDA adapters (#121) and the fake context (#122)",
        "need": "required",
        "system": "command-model",
        "summary": "Say who asks: the adapters from the member's permissions in the server and never those in a channel, the fake context from what a test states.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "Commands for a person's own setting (#125)",
        "need": "required",
        "system": "command-model",
        "summary": "Say whose value it is, whether it holds in every server and whether it is hidden.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "Help (#123) and suggestions (#126)",
        "need": "required",
        "system": "command-model",
        "summary": "Ask the decision for each command.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "Context menus (#127) and component routes (#128)",
        "need": "required",
        "system": "command-model",
        "summary": "Settle what stands for a command's path in a menu's entry and in a route. `AccessRequest` carries a `CommandPath` and is Experimental, so it can change for them. A route asks the decision too.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The bot runtime (#7)",
        "need": "required",
        "system": null,
        "summary": "Make one decision with the installed implementation of the grants. When it moves JDA, `DenialTextsDeterministicTest` shows whether a permission was renamed, and the texts are read again.",
        "link": "consequences.md#6-follow-ups"
      },
      {
        "who": "The units that change the ABI dump, the README, the changelog or the contributing guide",
        "need": "required",
        "system": "command-model",
        "summary": "Land one after the other; this one follows #113.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "An application that writes its own `AccessGrants`",
        "need": "optional",
        "system": "command-model",
        "summary": "Opt in to `@ExperimentalBotToolsApi`, look at `valueOwner`, and set a time limit where one is needed, because the decision sets none. It can test its implementation, since `AccessRequest` has a public constructor.",
        "link": "consequences.md#5-known-gaps"
      },
      {
        "who": "Consumers of `bottools-core`",
        "need": "none",
        "system": "command-model",
        "summary": "No new dependency, and no signature changes.",
        "link": "consequences.md#1-published-artifacts"
      }
    ],
    "api": [
      {
        "surface": "`Denial`",
        "change": "added",
        "tier": "supported-extension",
        "extendTier": "supported-extension",
        "system": "command-model",
        "summary": "Why someone may not do something, as the failure of a `Result`: an open, stackless failure whose `reason` is the text for the person refused. A plugin adds kinds of its own.",
        "link": "plan.md#510-tiers-and-linkage"
      },
      {
        "surface": "`Denial.LevelNotMet`, `Denial.GrantUnknown`, `Denial.GuildOnly`, `Denial.OwnValueOnly`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "command-model",
        "summary": "The library's four kinds, final and with public constructors. The first two carry the level needed, without its lock. A caller branches on kinds with an `else`, because kinds can be added.",
        "link": "plan.md#55-the-kinds-of-refusal"
      },
      {
        "surface": "`AccessGrants`, `AccessGrants.None`",
        "change": "added",
        "tier": "experimental",
        "extendTier": "experimental",
        "system": "command-model",
        "summary": "The one question about who may run a command that an application can replace, and its default, which grants nothing. Behind `@ExperimentalBotToolsApi` until the permission system is built against it.",
        "link": "plan.md#56-the-question-to-a-servers-grants"
      },
      {
        "surface": "`AccessRequest`",
        "change": "added",
        "tier": "experimental",
        "extendTier": "closed",
        "system": "command-model",
        "summary": "What the grants are asked: the command, the access, the place, the member with their roles and permissions, and the person whose value it is. Behind `@ExperimentalBotToolsApi`.",
        "link": "plan.md#61-commandaccessaccessrequestkt"
      }
    ],
    "conversion": [],
    "source": "consequences.md",
    "link": "consequences.md#1-published-artifacts"
  },
  "tests": {
    "base": "573d95927673237a825bdb1b2dfd5b354601c905",
    "updated": "2026-12-31T15:28:33Z",
    "added": [
      {
        "class": "AccessRequestTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/access/AccessRequestTest.kt",
        "tests": 4,
        "rows": [
          "grants-seam"
        ],
        "stage": "s1",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-31T15:28:33Z"
        }
      },
      {
        "class": "AccessGrantsTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/access/AccessGrantsTest.kt",
        "tests": 3,
        "rows": [
          "grants-seam"
        ],
        "stage": "s1",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-31T15:28:33Z"
        }
      },
      {
        "class": "DenialTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/check/DenialTest.kt",
        "tests": 7,
        "rows": [
          "the-refusal"
        ],
        "stage": "s2",
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-31T15:28:33Z"
        }
      },
      {
        "class": "DenialTextsDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/check/DenialTextsDeterministicTest.kt",
        "tests": 4,
        "rows": [
          "the-refusal",
          "decision-table"
        ],
        "stage": "s2",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-31T15:28:33Z"
        }
      },
      {
        "class": "AccessDecisionTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/check/AccessDecisionTest.kt",
        "tests": 14,
        "rows": [
          "the-decision",
          "grants-seam",
          "another-persons-value",
          "three-grants"
        ],
        "stage": "s3",
        "result": {
          "state": "passed",
          "passed": 14,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-31T15:28:33Z"
        }
      },
      {
        "class": "AccessDecisionDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/check/AccessDecisionDeterministicTest.kt",
        "tests": 1,
        "rows": [
          "the-decision",
          "decision-table"
        ],
        "stage": "s3",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-31T15:28:33Z"
        }
      },
      {
        "class": "PersonalValueDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/check/PersonalValueDeterministicTest.kt",
        "tests": 5,
        "rows": [
          "another-persons-value",
          "decision-table"
        ],
        "stage": "s3",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-31T15:28:33Z"
        }
      },
      {
        "class": "AccessGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/command/check/AccessGatingTest.kt",
        "tests": 3,
        "rows": [
          "the-decision",
          "another-persons-value",
          "three-grants"
        ],
        "stage": "s3",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-31T15:28:33Z"
        }
      }
    ],
    "amended": [],
    "relevant": [
      {
        "class": "AccessTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/access/AccessTest.kt",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-31T15:28:33Z"
        }
      },
      {
        "class": "AccessCombinationDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/access/AccessCombinationDeterministicTest.kt",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-31T15:28:33Z"
        }
      },
      {
        "class": "CommandProjectionTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/registration/CommandProjectionTest.kt",
        "tests": 7,
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-31T15:28:33Z"
        },
        "rows": [
          "the-decision"
        ]
      },
      {
        "class": "RegistrationJsonDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/registration/RegistrationJsonDeterministicTest.kt",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-31T15:28:33Z"
        },
        "rows": [
          "the-decision"
        ]
      },
      {
        "class": "RegistrationGatingTest",
        "module": "bottools-core",
        "testSet": "gating",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/command/registration/RegistrationGatingTest.kt",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-31T15:28:33Z"
        },
        "rows": [
          "the-decision"
        ]
      },
      {
        "class": "CommandClassesLinkageTest",
        "module": "bottools-data-sqlite",
        "testSet": "integration",
        "path": "bottools-data-sqlite/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/CommandClassesLinkageTest.kt",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-31T15:28:33Z"
        }
      }
    ],
    "other": {
      "byModule": {
        "bottools-stats": {
          "integration": 1
        },
        "build-logic": {
          "gating": 3,
          "component": 6,
          "integration": 8,
          "deterministic": 2,
          "e2e": 4,
          "nonfunctional": 3
        }
      }
    }
  },
  "roadmap": {
    "issue": 5,
    "title": "Phase 3 — Command model: definitions, validation, typed invocation, dispatch and help",
    "asOf": "2026-12-31",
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
        "state": "OPEN"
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
  "followUps": [
    {
      "issue": 120,
      "note": "the log of a failing implementation of the grants, as a named event with its row in `docs/logging-events.md`"
    },
    {
      "issue": 127,
      "note": "what stands for a path in a menu's entry"
    },
    {
      "issue": 128,
      "note": "what stands for a path in a component's route"
    },
    {
      "issue": 131,
      "note": "the grants of a server, stored, and with them the end of the Experimental tier for `AccessGrants` and `AccessRequest`"
    },
    {
      "issue": 7,
      "note": "when JDA moves, a permission it renamed: `DenialTextsDeterministicTest` fails then, and the texts are read again"
    },
    {
      "name": "A person's permissions in a server, resolved from a direct message",
      "note": "the change that needs it; no issue holds it"
    }
  ],
  "documents": [],
  "notes": {
    "corrections": [
      {
        "what": "Three Rows, the decision, the refusal and another person's value, named the packages `command.access` and `command` as their place, before the plan had settled it. The plan puts all three in `command.check`, and the Rows name that package now.",
        "when": "2026-12-31"
      },
      {
        "what": "The reports of the four implementation stages, 17 finished substages and four stage ends, arrived together, between 2 and 10 minutes late, and were recorded at their arrival, 15:20:59 to 15:21:07 UTC. They now stand at the times the reports gave. First stage: its three substages at 15:11:24, its end at 15:12:42. Second: level, refusal and kinds at 15:13:08, dump at 15:13:12, tests at 15:13:30, its end at 15:14:36. Third: its seven substages at 15:16:14, its end at 15:17:49. Fourth: modules at 15:18:16, reference and its end at 15:18:54. The start of each later stage moved with the end before it. The reports were applied again to a copy of the record as it stood before them: at their arrival they gave this record exactly, and at their own times they changed these times and nothing else.",
        "when": "2026-12-31"
      }
    ]
  },
  "issueBoards": {
    "1": "../../dashboard.html",
    "110": "../110-command-options/dashboard.html",
    "111": "../111-command-definition/dashboard.html",
    "112": "../112-command-classes/dashboard.html",
    "113": "../113-command-registration/dashboard.html"
  },
  "links": {
    "workBoard": "../../../index.html",
    "repoBoard": "../../../../dashboards/index.html",
    "boards": {
      "command-model": "../../../../dashboards/command-model/index.html"
    }
  }
}
);
