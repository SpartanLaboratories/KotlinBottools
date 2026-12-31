/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/KotlinBottools",
  "issue": 5,
  "slug": "5-phase-3-command-model",
  "folder": "docs/plans/1-bottools-consolidation/5-phase-3-command-model",
  "kind": "tracking",
  "title": "Command model",
  "issueTitle": "Phase 3 — Command model: definitions, validation, typed invocation, dispatch and help",
  "function": "Phase 3 of the BotTools consolidation builds the command model of the library, in `bottools-core`: one immutable definition of a command becomes a slash registration, a typed form and its help, and every invocation runs through one handler with a context of its own. Its scope is the tree and its DSL, the validator and the slash projection, the alias table, the typed parser and the prefix policy, the context with its three acknowledgement modes, the dispatcher with automatic deferral, preconditions, `CommandMessages`, help, components and `FakeCommandContext`. It rebuilds the surface of the earlier commands without their code, which keeps the state of an invocation on shared objects. Its own architecture comes first, and splits it into sub-issues. It is done when the parser, alias resolution, the validator and help pass as pure functions, the deferral timer passes on a controllable clock, the slash registration matches its snapshot, the alias and path tables and the `custom_id` codec pass, and concurrent invocations of one definition do not interfere; the version stays `1.0.0-SNAPSHOT`.",
  "status": "building",
  "sized": "2026-12-28T01:23:02Z",
  "parent": {
    "issue": 1,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": "docs/issue-5-command-model",
  "baseline": {
    "ref": "main",
    "sha": "265db47e97cde47f53ef5f6cf7f663e4e6fb6066",
    "date": "2026-12-27"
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
      "slug": "kotlinbottools",
      "name": "KotlinBottools",
      "slot": 0,
      "top": "KotlinBottools",
      "status": "built",
      "board": "docs/dashboards/index.html"
    },
    {
      "slug": "configuration",
      "name": "Configuration",
      "slot": 2,
      "top": "Bot runtime",
      "status": "built",
      "board": "docs/dashboards/configuration/index.html"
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
      "slug": "build-and-ci-skeleton",
      "name": "Build and CI skeleton",
      "slot": 7,
      "top": "Build and CI skeleton",
      "status": "built",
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
      "slug": "outbound-http",
      "name": "Outbound HTTP",
      "slot": 4,
      "top": "Outbound HTTP",
      "status": "planned",
      "board": null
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
    }
  ],
  "wip": {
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
    "current": [
      "command-access.built"
    ],
    "questions": [],
    "research": null,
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
    "plan": null,
    "stages": [],
    "remediation": null,
    "open": [
      {
        "text": "The approved design of the library says that no command is a class, names a setting's commands `get<name>` and `set<name>`, has the stats framework install a game's whole command group, and leaves reserving a channel to a later release. The design of the command model changes all four and proposes the dated notes for sections 7.1, 7.5, 10.1 and 13 of that document.",
        "raised": "research-planning",
        "ref": "../architecture.md#71-command-model",
        "shownOpen": "2026-12-28T03:07:28Z",
        "resolved": "2026-12-28T21:16:00Z"
      }
    ],
    "event": {
      "name": "sub-issues-filed",
      "at": "2026-12-28T23:21:25Z",
      "note": "final: filing done"
    },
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
    "next": "command-checks",
    "qa": [],
    "qaMax": 3,
    "waitingOn": null,
    "resume": null,
    "blockers": {
      "waitsOn": [],
      "blocks": []
    },
    "landing": {
      "pr": 109,
      "merge": "f60d01d9ce55a22542be09e6586988f234a37b68",
      "date": "2026-12-28"
    },
    "waits": [
      {
        "step": "interview",
        "since": "2026-12-28T01:49:14Z",
        "ended": "2026-12-28T02:31:54Z",
        "by": "halted"
      },
      {
        "step": "architecture",
        "since": "2026-12-28T05:10:45Z",
        "ended": "2026-12-28T20:03:10Z",
        "by": "halted"
      },
      {
        "step": "architecture",
        "since": "2026-12-28T20:49:30Z",
        "ended": "2026-12-28T21:02:40Z",
        "by": "halted"
      },
      {
        "step": "document",
        "since": "2026-12-28T21:57:10Z",
        "ended": "2026-12-28T22:39:40Z",
        "by": "halted"
      }
    ],
    "architecture": null,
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
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Research verified",
      "date": "2026-12-28",
      "ref": "research/README.md",
      "note": "nine questions, each with its findings file; 156 claims checked again at their sources on 2026-12-28: 155 hold, one, on the kinds of component, is no longer current, and none is left unclear"
    },
    {
      "column": "considered",
      "label": "Options weighed",
      "date": "2026-12-28",
      "ref": "architecture.md",
      "note": "21 units, each with the design chosen for it (§7) and the alternatives declined (§12, §15)"
    },
    {
      "column": "verdict",
      "label": "Architecture final",
      "date": "2026-12-28",
      "ref": "architecture.md",
      "note": "21 units in landing order (§13.1), the contracts between them (§13.2) and the risks at the systems level (§14), with every consideration settled (§15); the consequences written, and dated notes in six earlier documents"
    }
  ],
  "trail": [
    {
      "date": "2026-12-28",
      "column": "gap",
      "label": "Sized; the interview starts"
    },
    {
      "date": "2026-12-28",
      "column": "gap",
      "label": "Halted at the interview: waiting on you (The maintainer's answers to seven questions on how the commands behave.)"
    },
    {
      "date": "2026-12-28",
      "column": "gap",
      "label": "Resumed at the interview"
    },
    {
      "date": "2026-12-28",
      "column": "gap",
      "label": "Research planning: 0 questions drafted"
    },
    {
      "date": "2026-12-28",
      "column": "gap",
      "label": "Research planning: 9 questions drafted"
    },
    {
      "date": "2026-12-28",
      "column": "gap",
      "label": "Research started: `two-definition-styles`, `open-command-classes-in-kotlin`, `suggestions-while-typing`, `command-access`, `acknowledgement-on-a-deadline`, `component-routes`, `channel-reservation`, `testing-without-discord`, `old-archetypes-and-blast-radius`"
    },
    {
      "date": "2026-12-28",
      "column": "gap",
      "label": "Research returned: `channel-reservation`",
      "ref": "research/channel-reservation.md"
    },
    {
      "date": "2026-12-28",
      "column": "gap",
      "label": "Research returned: `suggestions-while-typing`",
      "ref": "research/suggestions-while-typing.md"
    },
    {
      "date": "2026-12-28",
      "column": "gap",
      "label": "Research returned: `testing-without-discord`",
      "ref": "research/testing-without-discord.md"
    },
    {
      "date": "2026-12-28",
      "column": "gap",
      "label": "Research returned: `command-access`",
      "ref": "research/command-access.md"
    },
    {
      "date": "2026-12-28",
      "column": "gap",
      "label": "Research returned: `two-definition-styles`",
      "ref": "research/two-definition-styles.md"
    },
    {
      "date": "2026-12-28",
      "column": "gap",
      "label": "Research returned: `old-archetypes-and-blast-radius`",
      "ref": "research/old-archetypes-and-blast-radius.md"
    },
    {
      "date": "2026-12-28",
      "column": "gap",
      "label": "Research returned: `acknowledgement-on-a-deadline`",
      "ref": "research/acknowledgement-on-a-deadline.md"
    },
    {
      "date": "2026-12-28",
      "column": "gap",
      "label": "Research returned: `component-routes`",
      "ref": "research/component-routes.md"
    },
    {
      "date": "2026-12-28",
      "column": "gap",
      "label": "Research returned: `open-command-classes-in-kotlin`",
      "ref": "research/open-command-classes-in-kotlin.md"
    },
    {
      "date": "2026-12-28",
      "column": "gap",
      "label": "Verification started: 9 findings"
    },
    {
      "date": "2026-12-28",
      "column": "gap",
      "label": "Research verified; the architecture next",
      "ref": "research/README.md"
    },
    {
      "date": "2026-12-28",
      "column": "considered",
      "label": "Architecture stage: check/accept · write: done — The design draws seventeen systems around one description of a command and splits the work into twenty-one units, with ten considerations left open."
    },
    {
      "date": "2026-12-28",
      "column": "considered",
      "label": "Architecture stage: report · check/accept: accepted — The review found the design sound; one unit's dependency was corrected and the property command's ready-made verbs redrawn, and eight questions on the class style, two tiers, option values and what is carried of the old library go to the maintainer."
    },
    {
      "date": "2026-12-28",
      "column": "considered",
      "label": "Halted at the architecture: waiting on you (The stability tier of two parts of the command model at 1.0.0: the open command classes, and the routes for buttons and select menus)"
    },
    {
      "date": "2026-12-28",
      "column": "considered",
      "label": "Resumed at the architecture"
    },
    {
      "date": "2026-12-28",
      "column": "considered",
      "label": "Halted at the architecture: waiting on you (The stability tier of two command classes that other modules build: OnlineCommand and GameStatsCommand)"
    },
    {
      "date": "2026-12-28",
      "column": "considered",
      "label": "Architecture signed off",
      "ref": "architecture.md"
    },
    {
      "date": "2026-12-28",
      "column": "verdict",
      "label": "Architecture final, with its units",
      "ref": "architecture.md"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "Open point resolved: The approved design of the library says that no command is a class, names a setting's commands `get<name>` and `set<name>`, has the stats framework install a game's whole command group, and leaves reserving a channel to a later release. The design of the command model changes all four and proposes the dated notes for sections 7.1, 7.5, 10.1 and 13 of that document.",
      "ref": "../architecture.md#71-command-model"
    },
    {
      "date": "2026-12-28",
      "column": "verdict",
      "label": "Planning branch `docs/issue-5-command-model` confirmed"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "Halted at the Document step: waiting on you (Which commands count as proof that OnlineCommand works, so that it keeps its Supported Extension tier at 1.0.0)"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "Resumed at the Document step"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "Document: every stage done"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "Merge: merging it"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "The plan landed in PR #109, merge f60d01d",
      "ref": "PR #109"
    },
    {
      "date": "2026-12-28",
      "column": "considered",
      "label": "21 of 21 units filed as sub-issues; filing done"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "#110 started"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "#110 complete: the review approved"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "#110 landed"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "#111 started"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "#111 complete: the review approved"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "#111 landed"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "#112 started"
    },
    {
      "date": "2026-12-30",
      "column": "built",
      "label": "#112 complete: the review approved"
    },
    {
      "date": "2026-12-30",
      "column": "built",
      "label": "#112 landed"
    },
    {
      "date": "2026-12-31",
      "column": "built",
      "label": "#113 started"
    },
    {
      "date": "2026-12-31",
      "column": "built",
      "label": "#113 landed"
    },
    {
      "date": "2026-12-31",
      "column": "built",
      "label": "#114 started"
    },
    {
      "date": "2026-12-31",
      "column": "built",
      "label": "#114 complete: the review approved"
    }
  ],
  "rows": [
    {
      "id": "command-options",
      "group": "Defining a command",
      "name": "Command options",
      "system": "command-model",
      "where": "`bottools-core`: `command.option`",
      "unit": {
        "n": 1,
        "slug": "command-options",
        "title": "Command options: typed keys, their factories and the binding of one value",
        "blockedBy": [],
        "issue": 110,
        "board": "110-command-options/dashboard.html",
        "folder": "110-command-options/",
        "dates": {
          "created": "2026-12-28",
          "landed": "2026-12-29"
        },
        "tests": {
          "updated": "2026-12-29T03:27:34Z",
          "added": [
            {
              "class": "OptionKeyTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/option/OptionKeyTest.kt",
              "tests": 10,
              "stage": "s3",
              "rows": [
                "option-key",
                "refinements",
                "option-factories",
                "option-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 10,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T03:27:34Z"
              }
            },
            {
              "class": "OptionBindingTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/option/OptionBindingTest.kt",
              "tests": 10,
              "stage": "s3",
              "rows": [
                "binding",
                "text-option",
                "option-factories",
                "refinements",
                "option-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 10,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T03:27:34Z"
              }
            },
            {
              "class": "ArgumentErrorTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/option/ArgumentErrorTest.kt",
              "tests": 5,
              "stage": "s1",
              "rows": [
                "argument-error",
                "option-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T03:27:34Z"
              }
            },
            {
              "class": "ChoiceTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/option/ChoiceTest.kt",
              "tests": 3,
              "stage": "s1",
              "rows": [
                "refinements",
                "option-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T03:27:34Z"
              }
            },
            {
              "class": "OptionTextsDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/option/OptionTextsDeterministicTest.kt",
              "tests": 13,
              "stage": "s2",
              "rows": [
                "binding",
                "refinements",
                "text-option",
                "option-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 13,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T03:27:34Z"
              }
            },
            {
              "class": "OptionNumbersDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/option/OptionNumbersDeterministicTest.kt",
              "tests": 12,
              "stage": "s2",
              "rows": [
                "binding",
                "refinements",
                "option-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 12,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T03:27:34Z"
              }
            },
            {
              "class": "OptionIdsDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/option/OptionIdsDeterministicTest.kt",
              "tests": 9,
              "stage": "s3",
              "rows": [
                "ids-as-values",
                "binding",
                "option-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T03:27:34Z"
              }
            },
            {
              "class": "MentionableIdTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/option/MentionableIdTest.kt",
              "tests": 3,
              "stage": "s3",
              "rows": [
                "ids-as-values",
                "option-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T03:27:34Z"
              }
            },
            {
              "class": "OptionsJdaIntegrationTest",
              "module": "bottools-core",
              "testSet": "integration",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/command/option/OptionsJdaIntegrationTest.kt",
              "tests": 4,
              "stage": "s3",
              "rows": [
                "option-key",
                "option-factories",
                "ids-as-values",
                "option-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T03:27:34Z"
              }
            },
            {
              "class": "OptionsGatingTest",
              "module": "bottools-core",
              "testSet": "gating",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/command/option/OptionsGatingTest.kt",
              "tests": 5,
              "stage": "s4",
              "rows": [
                "option-factories",
                "text-option",
                "ids-as-values",
                "binding",
                "argument-error",
                "option-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T03:27:34Z"
              }
            },
            {
              "class": "OptionsSurfaceTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/option/OptionsSurfaceTest.kt",
              "tests": 4,
              "stage": "s4",
              "rows": [
                "option-factories",
                "option-key",
                "refinements",
                "abi-dump-and-version",
                "option-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T03:27:34Z"
              }
            },
            {
              "class": "ArgumentErrorTextsDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/option/ArgumentErrorTextsDeterministicTest.kt",
              "tests": 10,
              "stage": "s4",
              "rows": [
                "argument-error",
                "option-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 10,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T03:27:34Z"
              }
            },
            {
              "class": "OptionPrivacyNonFunctionalTest",
              "module": "bottools-core",
              "testSet": "nonfunctional",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/command/option/OptionPrivacyNonFunctionalTest.kt",
              "tests": 3,
              "stage": "s4",
              "rows": [
                "argument-error",
                "option-key",
                "text-option",
                "binding",
                "option-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T03:27:34Z"
              }
            }
          ],
          "amended": [],
          "relevant": [],
          "rowNames": {
            "option-key": "The option key",
            "option-factories": "The option factories",
            "text-option": "`textOption`, an option over a core parser",
            "refinements": "The options' refinements",
            "ids-as-values": "Ids as the values of a person, a role and a channel",
            "binding": "The binding of one raw value",
            "argument-error": "`ArgumentError`",
            "option-tests": "The tests of the options",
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
        "dump": {
          "merge": "49de9f3",
          "dumps": 6,
          "changed": true,
          "lines": [
            766,
            886
          ],
          "classes": [
            85,
            103
          ],
          "members": [
            511,
            577
          ],
          "added": {
            "classes": 18,
            "members": 66
          },
          "removed": {
            "classes": 0,
            "members": 0
          }
        },
        "landing": {
          "pr": 132,
          "merge": "49de9f355a887e89abf6bb86895eeca8dbc98e00"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "Nothing in `bottools-core` describes an argument of a command. The old `Option` took its type as a word, read any word it did not know as a text, and every slash option reached its handler as text.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/commands/Option.kt:17` — an unknown word becomes a text option",
          "`legacy/src/main/kotlin/bottools/main/Parser.kt:53` — every slash option flattened to text",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/TextParser.kt:31` — core's parsing vocabulary, which no command option uses yet"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-the-repository"
      },
      "options": [
        {
          "id": "typed-keys-yielding-ids",
          "name": "Typed keys from named factories, where a person, a role and a channel yield core's ids",
          "verdict": "accepted",
          "summary": "An option is an immutable key with its name, description, Discord type, bounds, choices and default. `textOption` takes a core `TextParser`, and JDA's entity is reached through `native`.",
          "source": "architecture.md §7.1",
          "link": "architecture.md#71-options"
        },
        {
          "id": "entity-valued-options",
          "name": "A person, a role and a channel option that yield JDA entities",
          "verdict": "declined",
          "why": "The typed form would look every such argument up, a setting's `set` would map the entity back to the id it stores, and a test of any handler with such an option would need a mock. Once released, a move to ids is a major version.",
          "source": "architecture.md §15",
          "link": "architecture.md#15-considerations"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "An option is an immutable typed key from a named top-level factory, with an explicit name.",
            "ref": "architecture.md#71-options",
            "excerpt": {
              "ref": "architecture.md#71-options",
              "heading": "7.1 Options",
              "paragraph": "Owns. The typed keys a leaf declares, their factories, the binding of one raw value to one option, and the kinds of failure of an argument.",
              "hash": "558a1cacaa76"
            }
          },
          {
            "text": "A person, a role and a channel option yield ids.",
            "ref": "architecture.md#71-options",
            "excerpt": {
              "ref": "architecture.md#71-options",
              "heading": "7.1 Options",
              "paragraph": "Owns. The typed keys a leaf declares, their factories, the binding of one raw value to one option, and the kinds of failure of an argument.",
              "hash": "558a1cacaa76"
            }
          },
          {
            "text": "Binding one raw value to an option is a pure function whose failure is an `ArgumentError`.",
            "ref": "architecture.md#71-options",
            "excerpt": {
              "ref": "architecture.md#71-options",
              "heading": "7.1 Options",
              "paragraph": "Owns. The typed keys a leaf declares, their factories, the binding of one raw value to one option, and the kinds of failure of an argument.",
              "hash": "558a1cacaa76"
            }
          }
        ],
        "defense": "Additive surface in `bottools-core`, blocked by no other unit. Ids are what the rest of the design works in: a setting's `set` stores one, suggestions and select menus carry one, the typed form reads one with no call to Discord, and a test supplies one with no mock.",
        "steps": [],
        "tests": [
          "Component: the factories and their refinements",
          "Deterministic: tables of the binding of one raw value, from the slash form and from typed text"
        ],
        "leaves": [
          "The values of an invocation (unit 10), how typed text is split (unit 8) and the running of a source of suggestions (unit 17)"
        ],
        "risks": [
          "A handler that needs a role's position or a member's nickname opts in to `native`, which is Experimental: a member of the context that yields an option's entity can be added later without a break"
        ],
        "source": "architecture.md §7.1 · §13.1 unit 1",
        "link": "architecture.md#71-options"
      },
      "asBuilt": {
        "state": "landed",
        "summary": "Landed through PR #132 as 49de9f3. `bottools-core` holds, at Stable Core, the typed keys of a command's options, `Option` and `OptionalOption`, the ten named factories that make them, `Choice`, `MentionableId`, `OptionKind` and the sealed `ArgumentError`, with one internal reading of a value for the slash form and for typed text. The ABI dump gains 120 lines and loses none. Nothing takes an option yet: #111 is the first unit that does."
      }
    },
    {
      "id": "command-definition",
      "group": "Defining a command",
      "name": "Command definitions",
      "system": "command-model",
      "where": "`bottools-core`: `command`, `command.definition`, `annotation`",
      "unit": {
        "n": 2,
        "slug": "command-definition",
        "title": "Command definitions: one description, the builder's scope, parts and the freeze",
        "blockedBy": [
          110
        ],
        "issue": 111,
        "dates": {
          "created": "2026-12-28",
          "landed": "2026-12-29"
        },
        "board": "111-command-definition/dashboard.html",
        "folder": "111-command-definition/",
        "tests": {
          "updated": "2026-12-29T21:18:53Z",
          "added": [
            {
              "class": "CommandPathTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/CommandPathTest.kt",
              "tests": 5,
              "stage": "s1",
              "rows": [
                "shared-vocabulary",
                "definition-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "InvocationLocationTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/InvocationLocationTest.kt",
              "tests": 3,
              "stage": "s1",
              "rows": [
                "shared-vocabulary",
                "definition-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "AcknowledgementTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/AcknowledgementTest.kt",
              "tests": 3,
              "stage": "s1",
              "rows": [
                "shared-vocabulary",
                "definition-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "AccessTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/access/AccessTest.kt",
              "tests": 3,
              "stage": "s1",
              "rows": [
                "access-value",
                "definition-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "AccessCombinationDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/access/AccessCombinationDeterministicTest.kt",
              "tests": 2,
              "stage": "s1",
              "rows": [
                "access-value",
                "definition-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "BoundArgumentsTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/context/BoundArgumentsTest.kt",
              "tests": 6,
              "stage": "s2",
              "rows": [
                "command-context",
                "definition-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "CommandContextGateTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/context/CommandContextGateTest.kt",
              "tests": 1,
              "stage": "s2",
              "rows": [
                "command-context",
                "abi-dump-and-version",
                "definition-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "CommandScopeTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/CommandScopeTest.kt",
              "tests": 6,
              "stage": "s3",
              "rows": [
                "builder-scopes",
                "definition-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "NodeSettingsTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/NodeSettingsTest.kt",
              "tests": 9,
              "stage": "s3",
              "rows": [
                "builder-scopes",
                "access-value",
                "definition-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "CommandTreeBuilderTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/CommandTreeBuilderTest.kt",
              "tests": 8,
              "stage": "s3",
              "rows": [
                "contributions",
                "definition-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "CommandTreeTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/CommandTreeTest.kt",
              "tests": 4,
              "stage": "s3",
              "rows": [
                "command-tree",
                "definition-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "DefinitionRulesTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DefinitionRulesTest.kt",
              "tests": 16,
              "stage": "s4",
              "rows": [
                "the-freeze",
                "definition-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 16,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "CommandDefinitionFailureTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/CommandDefinitionFailureTest.kt",
              "tests": 5,
              "stage": "s4",
              "rows": [
                "the-freeze",
                "definition-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "CommandPartTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/CommandPartTest.kt",
              "tests": 19,
              "stage": "s5",
              "rows": [
                "access-value",
                "builder-scopes",
                "command-part",
                "definition-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 19,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "CommandDefinitionGatingTest",
              "module": "bottools-core",
              "testSet": "gating",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/command/definition/CommandDefinitionGatingTest.kt",
              "tests": 5,
              "stage": "s6",
              "rows": [
                "access-value",
                "command-part",
                "the-freeze",
                "command-tree",
                "definition-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "DefinitionSurfaceTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DefinitionSurfaceTest.kt",
              "tests": 3,
              "stage": "s6",
              "rows": [
                "builder-scopes",
                "abi-dump-and-version",
                "definition-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "DefinitionTextsDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/definition/DefinitionTextsDeterministicTest.kt",
              "tests": 14,
              "stage": "s6",
              "rows": [
                "the-freeze",
                "definition-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 14,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "BotToolsDslTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/annotation/BotToolsDslTest.kt",
              "tests": 2,
              "stage": "Quality Review 1 fixes",
              "rows": [
                "builder-scopes",
                "definition-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "CommandDefinitionNonFunctionalTest",
              "module": "bottools-core",
              "testSet": "nonfunctional",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/command/definition/CommandDefinitionNonFunctionalTest.kt",
              "tests": 3,
              "stage": "Quality Review 1 fixes",
              "rows": [
                "the-freeze",
                "command-tree",
                "definition-tests"
              ],
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
            }
          ],
          "amended": [],
          "relevant": [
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
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "OptionsGatingTest",
              "module": "bottools-core",
              "testSet": "gating",
              "tests": 5,
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "ConfigGatingTest",
              "module": "bottools-core",
              "testSet": "gating",
              "tests": 12,
              "result": {
                "state": "passed",
                "passed": 12,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "LoggingEventsTableGatingTest",
              "module": "bottools-core",
              "testSet": "gating",
              "tests": 3,
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "TextCodecsGatingTest",
              "module": "bottools-core",
              "testSet": "gating",
              "tests": 7,
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
            },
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "ArgumentErrorTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 5,
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "ChoiceTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 3,
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "MentionableIdTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 3,
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "OptionBindingTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 10,
              "result": {
                "state": "passed",
                "passed": 10,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "OptionKeyTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 10,
              "result": {
                "state": "passed",
                "passed": 10,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "OptionsSurfaceTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 4,
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "BotConfigLoadTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 8,
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "BotConfigTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 7,
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "ConfigEventsTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 8,
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "ConfigFailureTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 4,
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "ConfigPropertiesTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 4,
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "ConfigReadTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 12,
              "result": {
                "state": "passed",
                "passed": 12,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "ConfigSchemaTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 10,
              "result": {
                "state": "passed",
                "passed": 10,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "PrivilegedIntentsTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 1,
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "SecretTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 5,
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "LoggingSurfaceTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 4,
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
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
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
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
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "TextCodecsListTest",
              "module": "bottools-core",
              "testSet": "component",
              "tests": 11,
              "result": {
                "state": "passed",
                "passed": 11,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "OptionsJdaIntegrationTest",
              "module": "bottools-core",
              "testSet": "integration",
              "tests": 4,
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "ConfigFilesIntegrationTest",
              "module": "bottools-core",
              "testSet": "integration",
              "tests": 7,
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "ArgumentErrorTextsDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "tests": 10,
              "result": {
                "state": "passed",
                "passed": 10,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "OptionIdsDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "tests": 9,
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "OptionNumbersDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "tests": 12,
              "result": {
                "state": "passed",
                "passed": 12,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "OptionTextsDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "tests": 13,
              "result": {
                "state": "passed",
                "passed": 13,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "BotConfigRulesDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "tests": 3,
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "ConfigNamesDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "tests": 7,
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "OptionPrivacyNonFunctionalTest",
              "module": "bottools-core",
              "testSet": "nonfunctional",
              "tests": 3,
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
            },
            {
              "class": "ConfigPrivacyNonFunctionalTest",
              "module": "bottools-core",
              "testSet": "nonfunctional",
              "tests": 3,
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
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
                "at": "2026-12-29T21:18:53Z"
              }
            }
          ],
          "other": {
            "byModule": {
              "build-logic": {
                "gating": 3,
                "component": 6,
                "integration": 7,
                "deterministic": 2,
                "e2e": 4,
                "nonfunctional": 3
              }
            }
          },
          "rowNames": {
            "shared-vocabulary": "The shared vocabulary",
            "access-value": "`Access`, what a definition declares",
            "command-context": "The context a handler receives",
            "builder-scopes": "The builder's scopes over one description",
            "command-part": "`CommandPart` and `add`",
            "contributions": "`commandTree` and its contributions",
            "the-freeze": "The freeze and `CommandDefinitionFailure`",
            "command-tree": "The immutable `CommandTree`",
            "definition-tests": "The tests of the definitions",
            "abi-dump-and-version": "The ABI dump and the version"
          }
        },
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
        "dump": {
          "merge": "30b90ac",
          "dumps": 6,
          "changed": true,
          "lines": [
            886,
            1099
          ],
          "classes": [
            103,
            137
          ],
          "members": [
            577,
            688
          ],
          "added": {
            "classes": 34,
            "members": 111
          },
          "removed": {
            "classes": 0,
            "members": 0
          }
        },
        "landing": {
          "pr": 138,
          "merge": "30b90acc6b837ca3fa5733ee4851781d65a39d6b"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The library has no definition of a command. The old ones are mutable objects: a child enters itself in its parent while it is constructed, and a second command of one name silently replaces the first.",
        "evidence": [
          "`bottools-core/api/bottools-core.api` — names no `command` package",
          "`legacy/src/main/kotlin/bottools/commands/SubCommand.kt:10` — a child adds itself to its parent from its own `init`",
          "`legacy/src/main/kotlin/bottools/main/Bot.kt:187` — a command registered under a name already taken replaces the other"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-the-repository"
      },
      "options": [
        {
          "id": "one-description-one-freeze",
          "name": "One internal description that the builder's scope writes, frozen once into an immutable `CommandTree` or a list of every violation",
          "verdict": "accepted",
          "summary": "Ready-made parts are values added with `add(part)`, every contribution names its owner, and `build()` returns the tree or a `CommandDefinitionFailure`.",
          "source": "architecture.md §7.2",
          "link": "architecture.md#72-definitions"
        },
        {
          "id": "builder-makes-instances",
          "name": "A builder that makes class instances",
          "verdict": "declined",
          "why": "Every builder block becomes an anonymous subclass under the class style's rules of initialisation, and the tree is made of objects a consumer can extend.",
          "wins": "a class style that is the only public one",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        },
        {
          "id": "public-third-model",
          "name": "A public third model that both styles translate into",
          "verdict": "declined",
          "why": "A third surface to document, test and keep compatible.",
          "wins": "a third style, such as annotations, that needs a programmatic target",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        },
        {
          "id": "check-at-construction",
          "name": "A check when a command object is constructed, or when it is added",
          "verdict": "declined",
          "why": "The subclass is not finished at the first, and a duplicate that another plugin adds later is invisible at the second.",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        },
        {
          "id": "merge-or-last-wins",
          "name": "A merge, or the last one winning, for a name declared twice",
          "verdict": "declined",
          "why": "Both are silent, and both are faults on record in the projects that do them.",
          "wins": "a form that extends a command declared elsewhere, which this design does not have",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        },
        {
          "id": "reserved-application-id",
          "name": "A reserved `PluginId` for an application's own commands",
          "verdict": "declined",
          "why": "The id shows in the dataset name of every erasure report, where a reserved word says nothing.",
          "wins": "several applications that share one store",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The builder's scope is the only writer of one internal description of the commands.",
            "ref": "architecture.md#72-definitions",
            "excerpt": {
              "ref": "architecture.md#72-definitions",
              "heading": "7.2 Definitions",
              "paragraph": "Owns. The one internal description of the commands, the scope that writes it, parts, the collector of contributions, the freeze with the model's own violations, and the tree.",
              "hash": "3fdf93ead999"
            }
          },
          {
            "text": "A ready-made part is a value that declares fresh nodes each time it is added, with `add(part)`.",
            "ref": "architecture.md#72-definitions",
            "excerpt": {
              "ref": "architecture.md#72-definitions",
              "heading": "7.2 Definitions",
              "paragraph": "Owns. The one internal description of the commands, the scope that writes it, parts, the collector of contributions, the freeze with the model's own violations, and the tree.",
              "hash": "3fdf93ead999"
            }
          },
          {
            "text": "One `build()` turns the description into an immutable tree, or returns every violation at once.",
            "ref": "architecture.md#72-definitions",
            "excerpt": {
              "ref": "architecture.md#72-definitions",
              "heading": "7.2 Definitions",
              "paragraph": "Owns. The one internal description of the commands, the scope that writes it, parts, the collector of contributions, the freeze with the model's own violations, and the tree.",
              "hash": "3fdf93ead999"
            }
          },
          {
            "text": "A second declaration of a name under one parent is a violation.",
            "ref": "architecture.md#72-definitions",
            "excerpt": {
              "ref": "architecture.md#72-definitions",
              "heading": "7.2 Definitions",
              "paragraph": "Owns. The one internal description of the commands, the scope that writes it, parts, the collector of contributions, the freeze with the model's own violations, and the tree.",
              "hash": "3fdf93ead999"
            }
          }
        ],
        "defense": "Additive in `bottools-core`. It gives the vocabulary, the description and the freeze that every later unit adds to, so the builder and the classes write one thing in one way, and a fault of a definition is found at start-up with all the others.",
        "steps": [],
        "tests": [
          "The model's rules as a pure function, with every violation returned at once",
          "A part under two parents, a part that includes itself, and a write after the freeze"
        ],
        "leaves": [
          "Discord's own rules (unit 4)",
          "The reply operations of `CommandContext` (unit 10), which this unit declares as the type a handler receives"
        ],
        "risks": [
          "`CommandPart`, a `fun interface` over a scope that carries the builder's marker, has not been compiled at Kotlin 2.5: if it does not compile, it becomes a plain interface and no other system changes",
          "Every later unit adds to the scopes and to the pass of the freeze: they land in one dependency order, on surface no release has carried"
        ],
        "source": "architecture.md §7.2 · §13.1 unit 2",
        "link": "architecture.md#72-definitions"
      },
      "asBuilt": {
        "state": "landed",
        "summary": "Landed through PR #138 as 30b90ac. `bottools-core` holds, at Stable Core, the words of an invocation, `Access` as a declared value, the two contexts a handler receives, the builder's scopes with ready-made parts, and one freeze that gives an immutable `CommandTree` or every problem found. The ABI dump gains 213 lines and loses none. #112 and #114 wait for no other unit now. Nothing runs a command until #120."
      }
    },
    {
      "id": "command-classes",
      "group": "Defining a command",
      "name": "Open command classes",
      "system": "command-model",
      "where": "`bottools-core`: `command.definition`",
      "unit": {
        "n": 3,
        "slug": "command-classes",
        "title": "The open command classes: groups, leaves and the one-function command",
        "blockedBy": [
          111
        ],
        "issue": 112,
        "dates": {
          "created": "2026-12-28",
          "landed": "2026-12-30"
        },
        "board": "112-command-classes/dashboard.html",
        "folder": "112-command-classes/",
        "tests": {
          "updated": "2026-12-30T21:12:36Z",
          "added": [
            {
              "class": "CommandTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/CommandTest.kt",
              "tests": 8,
              "stage": "s1",
              "rows": [
                "class-as-a-part"
              ],
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-30T21:12:36Z"
              }
            },
            {
              "class": "LeafCommandTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/LeafCommandTest.kt",
              "tests": 6,
              "stage": "s1",
              "rows": [
                "stating-a-definition",
                "the-handler"
              ],
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-30T21:12:36Z"
              }
            },
            {
              "class": "GroupCommandTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/GroupCommandTest.kt",
              "tests": 5,
              "stage": "s1",
              "rows": [
                "command-bases",
                "stating-a-definition"
              ],
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-30T21:12:36Z"
              }
            },
            {
              "class": "FunctionCommandTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/FunctionCommandTest.kt",
              "tests": 2,
              "stage": "s1",
              "rows": [
                "function-command"
              ],
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-30T21:12:36Z"
              }
            },
            {
              "class": "DefinitionStylesTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DefinitionStylesTest.kt",
              "tests": 10,
              "stage": "s2",
              "rows": [
                "both-styles-table",
                "the-handler"
              ],
              "result": {
                "state": "passed",
                "passed": 10,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-30T21:12:36Z"
              }
            },
            {
              "class": "CommandClassesLinkageTest",
              "module": "bottools-data-sqlite",
              "testSet": "integration",
              "path": "bottools-data-sqlite/src/test/kotlin/com/spartanlabs/testing/integration/bottools/linkage/CommandClassesLinkageTest.kt",
              "tests": 1,
              "stage": "s2",
              "rows": [
                "command-bases"
              ],
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-30T21:12:36Z"
              }
            },
            {
              "class": "OpenCommandClassesGatingTest",
              "module": "bottools-core",
              "testSet": "gating",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/command/definition/OpenCommandClassesGatingTest.kt",
              "tests": 1,
              "stage": "s3",
              "rows": [
                "guard-and-probe",
                "closed-member-set",
                "abi-dump-and-version"
              ],
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-30T21:12:36Z"
              }
            },
            {
              "class": "DetektPropertyUsedBeforeDeclarationIntegrationTest",
              "module": "build-logic",
              "testSet": "integration",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektPropertyUsedBeforeDeclarationIntegrationTest.kt",
              "tests": 5,
              "stage": "s4",
              "rows": [
                "declaration-order-rule"
              ],
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-30T20:57:49Z"
              }
            }
          ],
          "amended": [
            {
              "class": "DefinitionSurfaceTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DefinitionSurfaceTest.kt",
              "tests": 4,
              "stage": "s1",
              "rows": [
                "closed-member-set"
              ],
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-30T21:12:36Z"
              }
            },
            {
              "class": "CommandDefinitionGatingTest",
              "module": "bottools-core",
              "testSet": "gating",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/command/definition/CommandDefinitionGatingTest.kt",
              "tests": 6,
              "stage": "s2",
              "rows": [
                "both-styles-table"
              ],
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-30T21:12:36Z"
              }
            },
            {
              "class": "RootScriptsAgreementGatingTest",
              "module": "build-logic",
              "testSet": "gating",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/RootScriptsAgreementGatingTest.kt",
              "tests": 20,
              "stage": "s4",
              "rows": [
                "declaration-order-rule"
              ],
              "result": {
                "state": "passed",
                "passed": 20,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-30T20:57:49Z"
              }
            },
            {
              "class": "DokkaAggregationEndToEndTest",
              "module": "build-logic",
              "testSet": "e2e",
              "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/e2e/bottools/buildlogic/DokkaAggregationEndToEndTest.kt",
              "tests": 4,
              "stage": "s5",
              "rows": [
                "protected-members-in-the-reference"
              ],
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-30T20:57:49Z"
              }
            },
            {
              "class": "CommandDefinitionNonFunctionalTest",
              "module": "bottools-core",
              "testSet": "nonfunctional",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/command/definition/CommandDefinitionNonFunctionalTest.kt",
              "tests": 5,
              "stage": "Quality Review 1 fixes",
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-30T21:12:36Z"
              },
              "rows": [
                "class-as-a-part"
              ]
            }
          ],
          "relevant": [],
          "rowNames": {
            "command-bases": "The bases `Command`, `GroupCommand`, `LeafCommand` and `GuildLeafCommand`",
            "stating-a-definition": "How a subclass states its definition: `add` and `settings`",
            "the-handler": "The one handler a leaf overrides",
            "function-command": "`FunctionCommand`, the command made from one function",
            "class-as-a-part": "A class as a part over the one description",
            "closed-member-set": "The closed member set of the open classes, and their tier",
            "declaration-order-rule": "detekt's `PropertyUsedBeforeDeclaration`",
            "protected-members-in-the-reference": "The protected members in the API reference",
            "both-styles-table": "The table that writes each feature both ways",
            "guard-and-probe": "The guard over the open classes, and the probe of a subclass",
            "abi-dump-and-version": "The ABI dump and the version"
          }
        },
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
        "dump": {
          "merge": "7cabb6e",
          "dumps": 6,
          "changed": true,
          "lines": [
            1099,
            1129
          ],
          "classes": [
            137,
            142
          ],
          "members": [
            688,
            703
          ],
          "added": {
            "classes": 5,
            "members": 15
          },
          "removed": {
            "classes": 0,
            "members": 0
          }
        },
        "landing": {
          "pr": 140,
          "merge": "7cabb6e9ac92b7c84a6c7e6854b464b94b353167"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "A command cannot be written as a class on immutable definitions. The old `Command` keeps the server, member, channel and reply of the running invocation in its own fields, and reads open members before its subclass is constructed.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/commands/Command.kt:64` — the first of the invocation's fields, which run to line 87",
          "`legacy/src/main/kotlin/bottools/commands/Command.kt:120` — the `init` that reads the subclass's texts before it exists",
          "`legacy/src/main/kotlin/bottools/commands/PropertyCommand.kt:16` — behaviour that depends on the exact class of the object"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-the-repository"
      },
      "options": [
        {
          "id": "two-bases-one-root",
          "name": "`GroupCommand` and `LeafCommand` under one root, `Command`, writing the description the builder writes",
          "verdict": "accepted",
          "summary": "Options, children and parts are all added with `add(…)`, and a leaf overrides one `suspend` handler. The classes are Stable Core, and their set of members closes at `1.0.0`.",
          "source": "architecture.md §15",
          "link": "architecture.md#15-considerations"
        },
        {
          "id": "one-command-base",
          "name": "One `Command` base that either handles or holds parts",
          "verdict": "declined",
          "why": "The handler cannot be abstract, so a class that both handles and holds parts, or does neither, cannot be found at start-up without reflection over the consumer's class.",
          "source": "architecture.md §15",
          "link": "architecture.md#15-considerations"
        },
        {
          "id": "operator-for-parts",
          "name": "An operator that adds a part: `this + clear`, `this += clear` or `+clear`",
          "verdict": "declined",
          "why": "`this + clear` reads as making a new value, neither of the first two can return the option it registers, and a dropped `+` in the third adds nothing and gives no error.",
          "source": "architecture.md §15",
          "link": "architecture.md#15-considerations"
        },
        {
          "id": "overridable-definition-members",
          "name": "Overridable `name`, `description` and `options` members, read at the freeze",
          "verdict": "declined",
          "why": "Each is a read the base must postpone with no help from the compiler, and a permanent name in every consumer's class.",
          "wins": "a compiler diagnostic for an open member used during construction",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        },
        {
          "id": "lambda-to-base-constructor",
          "name": "A lambda passed to the base constructor and run there",
          "verdict": "declined",
          "why": "It runs before the subclass exists.",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        },
        {
          "id": "options-as-delegates",
          "name": "Options as delegates",
          "verdict": "declined",
          "why": "The property looks as if it held the value of one invocation.",
          "wins": "command objects made anew for each invocation",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered",
          "signature": "val city by stringOption(…)"
        },
        {
          "id": "opt-in-for-subclassing",
          "name": "An opt-in for subclassing the open classes",
          "verdict": "declined",
          "why": "It would sit on every command a consumer writes, to warn of a risk the closed set of members removes.",
          "wins": "a base class that has to gain abstract members after `1.0.0`",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        },
        {
          "id": "experimental-classes",
          "name": "The open classes Experimental until a consumer has built on them",
          "verdict": "declined",
          "why": "An opt-in would sit on every command written as a class until the classes graduate, and defining commands is what the library is for.",
          "source": "architecture.md §15",
          "link": "architecture.md#15-considerations"
        },
        {
          "id": "one-base-handler-in-init",
          "name": "One `Command` base with the handler given by a call in `init`",
          "verdict": "declined",
          "why": "A command then overrides no method, and the two bases find the same mistakes at compile time.",
          "source": "architecture.md §15",
          "link": "architecture.md#15-considerations"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A command written as a class extends `GroupCommand` or `LeafCommand`, under the root `Command`.",
            "ref": "architecture.md#73-the-open-command-classes",
            "excerpt": {
              "ref": "architecture.md#73-the-open-command-classes",
              "heading": "7.3 The open command classes",
              "paragraph": "Owns. The class style: the bases a consumer extends, and the one-function command.",
              "hash": "8b2b1530a3bc"
            }
          },
          {
            "text": "A subclass states its definition through `add` and `settings`, and overrides one `suspend` handler that takes the context as a parameter.",
            "ref": "architecture.md#73-the-open-command-classes",
            "excerpt": {
              "ref": "architecture.md#73-the-open-command-classes",
              "heading": "7.3 The open command classes",
              "paragraph": "Owns. The class style: the bases a consumer extends, and the one-function command.",
              "hash": "8b2b1530a3bc"
            }
          },
          {
            "text": "A part, a child and an option are added with `add`, and no operator.",
            "ref": "architecture.md#73-the-open-command-classes",
            "excerpt": {
              "ref": "architecture.md#73-the-open-command-classes",
              "heading": "7.3 The open command classes",
              "paragraph": "Owns. The class style: the bases a consumer extends, and the one-function command.",
              "hash": "8b2b1530a3bc"
            }
          },
          {
            "text": "The member set of each open class is closed at `1.0.0`.",
            "ref": "architecture.md#73-the-open-command-classes",
            "excerpt": {
              "ref": "architecture.md#73-the-open-command-classes",
              "heading": "7.3 The open command classes",
              "paragraph": "Owns. The class style: the bases a consumer extends, and the one-function command.",
              "hash": "8b2b1530a3bc"
            }
          },
          {
            "text": "`FunctionCommand` is the command made from one function.",
            "ref": "architecture.md#73-the-open-command-classes",
            "excerpt": {
              "ref": "architecture.md#73-the-open-command-classes",
              "heading": "7.3 The open command classes",
              "paragraph": "Owns. The class style: the bases a consumer extends, and the one-function command.",
              "hash": "8b2b1530a3bc"
            }
          }
        ],
        "defense": "The class style adds inheritance and no capability: the bases write the same description through the same functions. Stable Core rests on the library's own plugins (#11 to #15) being written on the classes before `1.0.0`; if none is by then, the classes ship Experimental.",
        "steps": [],
        "tests": [
          "One table writes each feature both ways and compares the nodes' declared fields; later units add their rows",
          "A guard over the open classes' blocks of the ABI dump",
          "A probe of what a subclass does while it is constructed, and of what an added member does to a compiled subclass"
        ],
        "leaves": [
          "The menu commands (unit 18) and the property commands (units 15 and 16), further bases of the same shape",
          "`OnlineCommand<T>` (#8) and `GameStatsCommand` (#10), bases of other modules under the same rule"
        ],
        "risks": [
          "An open class cannot gain members once released: growth goes onto the settings, into factories and into extensions, and the guard shows any addition",
          "A consumer keeps an invocation's data in a field: the context carries everything a handler is given, and the KDoc of the bases says so"
        ],
        "source": "architecture.md §7.3 · §13.1 unit 3",
        "link": "architecture.md#73-the-open-command-classes"
      },
      "asBuilt": {
        "state": "landed",
        "summary": "Landed through PR #140 as 7cabb6e. `bottools-core` holds, at Stable Core, the root `Command`, the open bases `GroupCommand`, `LeafCommand` and `GuildLeafCommand`, and `FunctionCommand`, a command made from one function. They write the same description as the builder's blocks, and `add` mounts them. The ABI dump gains 30 lines and loses none. Every module is held to detekt's rule on the order of declarations, and its API reference shows protected members. #113 waits for no other unit now. Nothing runs a command until #120."
      }
    },
    {
      "id": "command-registration",
      "group": "Defining a command",
      "name": "Registration",
      "system": "command-model",
      "where": "`bottools-core`: `command.registration`",
      "unit": {
        "n": 4,
        "slug": "command-registration",
        "title": "Registration: Discord's rules as violations, and the projection to JDA's command data",
        "blockedBy": [
          112
        ],
        "issue": 113,
        "dates": {
          "created": "2026-12-28",
          "landed": "2026-12-31"
        },
        "board": "113-command-registration/dashboard.html",
        "folder": "113-command-registration/",
        "tests": {
          "updated": "2026-12-31T04:20:44Z",
          "added": [
            {
              "class": "com.spartanlabs.testing.deterministic.bottools.command.definition.DiscordTextsDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/definition/DiscordTextsDeterministicTest.kt",
              "tests": 14,
              "stage": "s2",
              "result": {
                "state": "passed",
                "passed": 14,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-31T04:19:55Z"
              },
              "rows": [
                "command-rules",
                "option-rules",
                "rules-tests"
              ]
            },
            {
              "class": "com.spartanlabs.testing.component.bottools.command.definition.DiscordRulesTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DiscordRulesTest.kt",
              "tests": 9,
              "stage": "s2",
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-31T04:20:44Z"
              },
              "rows": [
                "command-rules",
                "rules-tests"
              ]
            },
            {
              "class": "com.spartanlabs.testing.component.bottools.command.definition.DiscordOptionRulesTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DiscordOptionRulesTest.kt",
              "tests": 15,
              "stage": "s2",
              "result": {
                "state": "passed",
                "passed": 15,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-31T04:19:55Z"
              },
              "rows": [
                "option-rules",
                "rules-tests"
              ]
            },
            {
              "class": "com.spartanlabs.testing.deterministic.bottools.command.registration.RegistrationJsonDeterministicTest",
              "module": "bottools-core",
              "testSet": "deterministic",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/registration/RegistrationJsonDeterministicTest.kt",
              "tests": 3,
              "stage": "s3",
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-31T04:19:55Z"
              },
              "rows": [
                "the-projection",
                "permission-and-contexts",
                "json-comparison"
              ]
            },
            {
              "class": "com.spartanlabs.testing.component.bottools.command.registration.CommandProjectionTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/registration/CommandProjectionTest.kt",
              "tests": 7,
              "stage": "s3",
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-31T04:19:55Z"
              },
              "rows": [
                "the-projection",
                "permission-and-contexts"
              ]
            },
            {
              "class": "com.spartanlabs.testing.integration.bottools.command.definition.DiscordRulesJdaIntegrationTest",
              "module": "bottools-core",
              "testSet": "integration",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/command/definition/DiscordRulesJdaIntegrationTest.kt",
              "tests": 2,
              "stage": "s3",
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-31T04:20:44Z"
              },
              "rows": [
                "rules-tests"
              ]
            },
            {
              "class": "com.spartanlabs.testing.gating.bottools.command.registration.RegistrationGatingTest",
              "module": "bottools-core",
              "testSet": "gating",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/command/registration/RegistrationGatingTest.kt",
              "tests": 2,
              "stage": "s3",
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-31T04:20:44Z"
              },
              "rows": [
                "command-rules",
                "the-projection",
                "permission-and-contexts"
              ]
            }
          ],
          "amended": [
            {
              "class": "com.spartanlabs.testing.component.bottools.command.option.ChoiceTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/option/ChoiceTest.kt",
              "tests": 4,
              "stage": "s1",
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-31T04:19:55Z"
              },
              "rows": [
                "option-rules"
              ]
            },
            {
              "class": "com.spartanlabs.testing.component.bottools.command.option.OptionKeyTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/option/OptionKeyTest.kt",
              "tests": 11,
              "stage": "s1",
              "result": {
                "state": "passed",
                "passed": 11,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-31T04:19:55Z"
              },
              "rows": [
                "option-rules"
              ]
            },
            {
              "class": "com.spartanlabs.testing.component.bottools.command.option.OptionBindingTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/option/OptionBindingTest.kt",
              "tests": 11,
              "stage": "s1",
              "result": {
                "state": "passed",
                "passed": 11,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-31T04:19:55Z"
              },
              "rows": [
                "option-rules"
              ]
            },
            {
              "class": "com.spartanlabs.testing.component.bottools.command.definition.CommandTreeTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/CommandTreeTest.kt",
              "tests": 5,
              "stage": "s1",
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-31T04:19:55Z"
              },
              "rows": [
                "command-rules"
              ]
            },
            {
              "class": "com.spartanlabs.testing.component.bottools.command.definition.DefinitionRulesTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DefinitionRulesTest.kt",
              "tests": 16,
              "stage": "s2",
              "result": {
                "state": "passed",
                "passed": 16,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-31T04:19:55Z"
              },
              "rows": [
                "command-rules",
                "rules-tests"
              ]
            },
            {
              "class": "com.spartanlabs.testing.component.bottools.command.definition.DefinitionStylesTest",
              "module": "bottools-core",
              "testSet": "component",
              "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DefinitionStylesTest.kt",
              "tests": 11,
              "stage": "s4",
              "result": {
                "state": "passed",
                "passed": 11,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-31T04:19:55Z"
              },
              "rows": [
                "both-styles"
              ]
            }
          ],
          "relevant": [],
          "rowNames": {
            "command-rules": "Discord's rules on commands and groups",
            "option-rules": "Discord's rules on options and choices",
            "the-projection": "The projection from a tree to `CommandData`",
            "permission-and-contexts": "The default permission, the contexts and the installation type",
            "rules-tests": "The tests of Discord's rules",
            "json-comparison": "The comparison with JDA's JSON",
            "both-styles": "The registration in the table of both styles"
          }
        },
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
        "dump": {
          "merge": "f6d7f94",
          "dumps": 6,
          "changed": false,
          "lines": [
            1129,
            1129
          ],
          "classes": [
            142,
            142
          ],
          "members": [
            703,
            703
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
          "pr": 142,
          "merge": "f6d7f94ebf20c86d4dcfcc38ccfb242213492b72"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "Nothing holds a command to Discord's rules before it is registered. The old library builds JDA's command data inside each command's constructor, where JDA throws at the first fault it meets.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/commands/SubCommand.kt:21` — JDA's data built while the command is constructed",
          "`legacy/src/main/kotlin/bottools/main/Bot.kt:188` — that data handed over for registration as it is",
          "`research/testing-without-discord.md` F1 — JDA's command JSON has no stable key order"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-the-repository"
      },
      "options": [
        {
          "id": "rules-then-projection",
          "name": "Discord's rules as violations of the one freeze, then a pure projection to `CommandData`",
          "verdict": "accepted",
          "summary": "The default permission comes from the weakest level under a top-level command. The result is compared with hand-reviewed JSON after a round trip through JDA.",
          "source": "architecture.md §7.4",
          "link": "architecture.md#74-registration"
        },
        {
          "id": "jda-as-validator",
          "name": "JDA's own checks as the validator",
          "verdict": "declined",
          "why": "JDA throws at the first fault it meets, and the library reports all of them.",
          "source": "architecture.md §7.4",
          "link": "architecture.md#74-registration"
        },
        {
          "id": "json-compared-as-text",
          "name": "The registration compared with JDA's JSON as text",
          "verdict": "declined",
          "why": "JDA's command JSON has no stable key order, so the comparison would fail on a change Discord does not see.",
          "source": "research/testing-without-discord.md §2",
          "link": "research/testing-without-discord.md#2-bottom-line"
        },
        {
          "id": "combined-permission-bits",
          "name": "The permissions of several levels combined in one default",
          "verdict": "declined",
          "why": "Manage Server and Administrator have no bit in common, and a default with no bit hides a command from managers.",
          "source": "architecture.md §7.4",
          "link": "architecture.md#74-registration"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Discord's rules are checked in the pass of the freeze, as violations.",
            "ref": "architecture.md#74-registration",
            "excerpt": {
              "ref": "architecture.md#74-registration",
              "heading": "7.4 Registration",
              "paragraph": "Owns. Discord's rules on registered commands, as violations of the freeze, and the projection of a tree to JDA's `CommandData`.",
              "hash": "074254cd0f9d"
            }
          },
          {
            "text": "The registration is an internal pure projection from the tree to JDA's command data.",
            "ref": "architecture.md#74-registration",
            "excerpt": {
              "ref": "architecture.md#74-registration",
              "heading": "7.4 Registration",
              "paragraph": "Owns. Discord's rules on registered commands, as violations of the freeze, and the projection of a tree to JDA's `CommandData`.",
              "hash": "074254cd0f9d"
            }
          },
          {
            "text": "Discord's default permission is set on a top-level command from the weakest level under it, and only when every leaf under it needs one.",
            "ref": "architecture.md#74-registration",
            "excerpt": {
              "ref": "architecture.md#74-registration",
              "heading": "7.4 Registration",
              "paragraph": "Owns. Discord's rules on registered commands, as violations of the freeze, and the projection of a tree to JDA's `CommandData`.",
              "hash": "074254cd0f9d"
            }
          }
        ],
        "defense": "Internal to `bottools-core`. JDA throws at the first fault it meets and the library reports all of them, so JDA's data is built only from a tree known to be valid. The call that registers is the bot runtime's (#7).",
        "steps": [],
        "tests": [
          "Discord's rules as a pure function, in the component set",
          "Deterministic: the registration compared with expected JSON reviewed by hand, after a round trip through JDA",
          "The registration in the table of both styles"
        ],
        "leaves": [
          "The call that registers the commands (#7)",
          "The expected files' entries for aliases, suggestions, menus and a group named after a variable (units 7, 17, 18 and 15)"
        ],
        "risks": [
          "The comparison after a round trip rests on reading JDA's sources: if it behaves otherwise, the two sides are compared as structures"
        ],
        "source": "architecture.md §7.4 · §13.1 unit 4",
        "link": "architecture.md#74-registration"
      },
      "asBuilt": {
        "state": "landed",
        "summary": "Landed through PR #142 as f6d7f94. A definition is held to Discord's rules in the one pass of the freeze, beside the command model's own, so one that Discord would refuse gives every problem at once. An internal function turns a tree into the data that registers its commands, with the default permission, the contexts and the installation type of each, and three expected files written by hand hold it. A description and the name of a choice are kept without the whitespace around them. No public signature changes, and the ABI dump stays as it was. #116 waits for no other unit now. Nothing is sent to Discord until #7."
      }
    },
    {
      "id": "command-access",
      "group": "Who may run it",
      "name": "Access",
      "system": "command-model",
      "where": "`bottools-core`: `command.access`, `command.check`",
      "unit": {
        "n": 5,
        "slug": "command-access",
        "title": "Who may run a command: the decision, the lock and the grants seam",
        "blockedBy": [
          111
        ],
        "issue": 114,
        "dates": {
          "created": "2026-12-28",
          "landed": null
        },
        "board": "114-command-access/dashboard.html",
        "folder": "114-command-access/",
        "live": {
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
          "waitingOn": null,
          "resume": null,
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
          "status": "building",
          "branch": "feat/issue-114-command-access",
          "event": {
            "name": "document",
            "at": "2026-12-31T18:52:44Z",
            "note": "7 of 7 stages done"
          },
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
          ],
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
          "rowNames": {
            "the-decision": "The one decision who may run a command",
            "grants-seam": "`AccessGrants` and its request",
            "the-refusal": "`Denial`, the refusal as data",
            "another-persons-value": "The question of acting on another person's value",
            "decision-table": "The decision as a table",
            "three-grants": "Three implementations of `AccessGrants`",
            "readme-changelog": "The README and the changelog",
            "abi-dump-and-version": "The ABI dump and the version"
          },
          "recon": {
            "research": {
              "reconstructed": true,
              "ended": "2026-12-31",
              "trail": [
                {
                  "date": "2026-12-31",
                  "label": "Nothing to research; the plan next"
                }
              ],
              "milestones": [
                {
                  "date": "2026-12-28",
                  "label": "Research verified, in #5's run",
                  "ref": "../research/README.md",
                  "note": "written on this board at sized from #5's findings on who may run a command, architecture §7.5 and this unit's row in §13.1, and what #111 left to this unit; the code, the README, the changelog and the ABI dump are read as #113 left them"
                }
              ]
            },
            "remediation": {
              "reconstructed": true,
              "ended": null,
              "trail": [],
              "milestones": []
            }
          }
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
          },
          "rowNames": {
            "the-decision": "The one decision who may run a command",
            "grants-seam": "`AccessGrants` and its request",
            "the-refusal": "`Denial`, the refusal as data",
            "another-persons-value": "The question of acting on another person's value",
            "decision-table": "The decision as a table",
            "three-grants": "Three implementations of `AccessGrants`"
          }
        },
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
      },
      "gap": {
        "kind": "missing",
        "summary": "No command says who may run it, and nothing decides it. The old command that ties a role to a reaction checks no permission of the person who runs it.",
        "evidence": [
          "`bottools-core/api/bottools-core.api` — names no `command` package",
          "`legacy/src/main/kotlin/bottools/plugins/reactionroles/AddReactionRole.kt` — ties a role to a reaction, with no check of who asks",
          "`research/command-access.md` F5 — a bot token cannot change a server's command permissions"
        ],
        "source": "architecture.md §9.4",
        "link": "architecture.md#94-adoption-verdicts"
      },
      "options": [
        {
          "id": "decision-with-additive-grants",
          "name": "`Access` of two levels with a lock, one internal decision, and `AccessGrants`, which can only add access",
          "verdict": "accepted",
          "summary": "Everyone, Manager (Manage Server) or Administrator; a node takes the stricter of its own and its ancestors'. An administrator always passes, a locked command is never opened, and the seam is Experimental.",
          "source": "architecture.md §7.5",
          "link": "architecture.md#75-access"
        },
        {
          "id": "seam-returns-decision",
          "name": "A seam that returns the whole access decision",
          "verdict": "declined",
          "why": "One forgotten branch of an implementation opens a locked command or shuts an administrator out.",
          "wins": "a permission system that must narrow as well as loosen",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        },
        {
          "id": "access-enum-or-sealed",
          "name": "`Access` as an `enum` or a sealed type",
          "verdict": "declined",
          "why": "A `when` over either can be exhaustive with no `else`, so a later value breaks a consumer's build.",
          "wins": "a vocabulary that can never grow",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        },
        {
          "id": "discord-permissions-as-grants",
          "name": "Discord's own command permissions as the store of grants",
          "verdict": "declined",
          "why": "They cannot name a permission, stop at the top-level command, cover no typed message, are lost on a rename, and can be changed by someone who is not an administrator.",
          "wins": "a bot that offers no typed form",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        },
        {
          "id": "owner-passes-every-check",
          "name": "The bot's owner passing every check",
          "verdict": "declined",
          "why": "\"Administrator\" would then mean something besides Discord's permission. A command for the owner alone is a check.",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A definition declares an `Access`: `Everyone`, `Manager` or `Administrator`, with `locked()`.",
            "ref": "architecture.md#75-access",
            "excerpt": {
              "ref": "architecture.md#75-access",
              "heading": "7.5 Access",
              "paragraph": "Owns. What a definition declares about who may run it, the one decision, its replaceable part, and the question of acting on another person's value.",
              "hash": "d53bd9cdcdc5"
            }
          },
          {
            "text": "One internal decision serves the dispatcher, help, suggestions and component routes.",
            "ref": "architecture.md#75-access",
            "excerpt": {
              "ref": "architecture.md#75-access",
              "heading": "7.5 Access",
              "paragraph": "Owns. What a definition declares about who may run it, the one decision, its replaceable part, and the question of acting on another person's value.",
              "hash": "d53bd9cdcdc5"
            }
          },
          {
            "text": "`AccessGrants`, the one replaceable part of the decision, can only add access, and is Experimental.",
            "ref": "architecture.md#75-access",
            "excerpt": {
              "ref": "architecture.md#75-access",
              "heading": "7.5 Access",
              "paragraph": "Owns. What a definition declares about who may run it, the one decision, its replaceable part, and the question of acting on another person's value.",
              "hash": "d53bd9cdcdc5"
            }
          }
        ],
        "defense": "One function answers for the dispatcher, help, suggestions and routes, so no path can forget the question. The administrator's pass, the lock and the checks are applied outside the replaceable part, which is therefore safe to hand to the later permission system.",
        "steps": [],
        "tests": [
          "The decision as a table",
          "Three implementations of `AccessGrants`, one that fails, one that grants everything and one that refuses everything, none of which shuts an administrator out or opens a locked command"
        ],
        "leaves": [
          "The permission system, a new issue: a server's own loosening of a command by role or by Discord permission"
        ],
        "risks": [
          "The seam is unproven until the permission system is built against it: it stays Experimental until then",
          "A store of grants is asked once for each node of a help page a person does not meet: a cache for each server is the permission system's"
        ],
        "source": "architecture.md §7.5 · §13.1 unit 5",
        "link": "architecture.md#75-access"
      },
      "asBuilt": {
        "state": "complete",
        "summary": "#114's run: the review approved; it is not merged yet.",
        "changes": [
          {
            "what": "The decision and who asks it stand in `command.check`, beside the refusals. `Access`, `AccessGrants` and `AccessRequest` stand in `command.access`. The design has the decision in `command.access` too.",
            "why": "The decision returns a `Denial`, and a `Denial` carries the `Access` that was needed. In `command.access` the two packages would use each other, which the design rules out.",
            "when": "#114 plan",
            "ref": "114-command-access/plan.md §5.3",
            "link": "114-command-access/plan.md#53-where-the-decision-stands"
          }
        ]
      }
    },
    {
      "id": "command-checks",
      "group": "Who may run it",
      "name": "Checks and cooldown",
      "system": "command-model",
      "where": "`bottools-core`: `command.check`",
      "unit": {
        "n": 6,
        "slug": "command-checks",
        "title": "Checks before a handler: server only, the owner, the bot's permissions, the plugin's switch and the cooldown",
        "blockedBy": [
          114
        ],
        "issue": 115,
        "dates": {
          "created": "2026-12-28",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "Nothing refuses a command for a reason other than access. The library has no server-only rule, no owner check, no cooldown and no switch for a plugin, and the old library learns that the bot lacks a permission only when a handler fails.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/main/Bot.kt:156` — a missing permission of the bot, caught as the handler's exception",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/id/PluginId.kt:29` — a plugin's id, with no switch keyed by it"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-the-repository"
      },
      "options": [
        {
          "id": "checks-without-side-effects",
          "name": "`Precondition` over a `CheckContext`, with no side effect, and the cooldown a limiter apart",
          "verdict": "accepted",
          "summary": "Help, suggestions and components ask the same checks the dispatcher asks. A refusal is a `Denial`, worded by `CommandMessages`, and the plugin's switch is a `Setting<Boolean>`.",
          "source": "architecture.md §7.6",
          "link": "architecture.md#76-checks-and-messages"
        },
        {
          "id": "checks-over-command-context",
          "name": "A check that takes the `CommandContext`, with the cooldown one of the checks",
          "verdict": "declined",
          "why": "Help and suggestions ask the checks about a command that no invocation exists for, a check has no reply to give, and showing help would use the cooldown up.",
          "source": "architecture.md §7.6",
          "link": "architecture.md#76-checks-and-messages"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A check is a question over a `CheckContext` with no side effect, and its refusal is a `Denial`.",
            "ref": "architecture.md#76-checks-and-messages",
            "excerpt": {
              "ref": "architecture.md#76-checks-and-messages",
              "heading": "7.6 Checks and messages",
              "paragraph": "Owns. The conditions besides access that refuse an invocation, the cooldown, the refusal as data, and the one interface that turns every refusal, failure and note into a message.",
              "hash": "7400c73f079f"
            }
          },
          {
            "text": "The cooldown is applied by the dispatcher alone, when a handler is about to run.",
            "ref": "architecture.md#76-checks-and-messages",
            "excerpt": {
              "ref": "architecture.md#76-checks-and-messages",
              "heading": "7.6 Checks and messages",
              "paragraph": "Owns. The conditions besides access that refuse an invocation, the cooldown, the refusal as data, and the one interface that turns every refusal, failure and note into a message.",
              "hash": "7400c73f079f"
            }
          },
          {
            "text": "A plugin's switch is a `Setting<Boolean>` made from its `PluginId`.",
            "ref": "architecture.md#76-checks-and-messages",
            "excerpt": {
              "ref": "architecture.md#76-checks-and-messages",
              "heading": "7.6 Checks and messages",
              "paragraph": "Owns. The conditions besides access that refuse an invocation, the cooldown, the refusal as data, and the one interface that turns every refusal, failure and note into a message.",
              "hash": "7400c73f079f"
            }
          }
        ],
        "defense": "Additive in `bottools-core`. A check with no side effect can be asked by help and suggestions as well as by the dispatcher, which is why the cooldown is a limiter apart and not a check.",
        "steps": [],
        "tests": [
          "The supplied checks and their refusals, a node's checks after its ancestors'",
          "The cooldown on virtual time"
        ],
        "leaves": [
          "`CommandMessages`, which words a refusal, arrives with the context (unit 10)",
          "The implementation of the port that names the bot's owner (#7)"
        ],
        "risks": [
          "The key `plugin.<id>.enabled` is fixed for good before any release: a plugin id too long for a setting key is a violation at the freeze"
        ],
        "source": "architecture.md §7.6 · §13.1 unit 6",
        "link": "architecture.md#76-checks-and-messages"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #115; its run has not started. It starts once #114 has landed."
      }
    },
    {
      "id": "typed-paths",
      "group": "Typed commands",
      "name": "Prefix, aliases and paths",
      "system": "command-model",
      "where": "`bottools-core`: `command.typed`, `config`",
      "unit": {
        "n": 7,
        "slug": "typed-paths",
        "title": "Typed commands: the prefix policy, aliases and path resolution",
        "blockedBy": [
          113
        ],
        "issue": 116,
        "dates": {
          "created": "2026-12-28",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "A typed message cannot become a command path. `BotConfig` says whether servers may use a bare prefix and holds no prefix itself, and the old parser knows a list of triggers and the first word after one.",
        "evidence": [
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/BotConfigKeys.kt:87` — the switch for a bare prefix in servers, with no key for the prefix",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/NearestName.kt:10` — the helper that finds the nearest name, used for configuration keys alone",
          "`legacy/src/main/kotlin/bottools/main/Parser.kt:17` — the old list of triggers"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-the-repository"
      },
      "options": [
        {
          "id": "policy-and-frozen-tables",
          "name": "`PrefixPolicy` with three supplied modes, and one frozen table where a canonical path wins over an alias",
          "verdict": "accepted",
          "summary": "The mention works everywhere, the bare prefix in direct messages, and in servers when the switch is on. Resolution is a pure function by longest match, and an alias is typed-only unless marked for the slash form.",
          "source": "architecture.md §7.7",
          "link": "architecture.md#77-typed-invocation"
        },
        {
          "id": "generated-old-spellings",
          "name": "The old spellings, such as `getcity`, generated by the library",
          "verdict": "declined",
          "why": "A plugin or an application adds the aliases it wants.",
          "source": "architecture.md §1.1",
          "link": "architecture.md#11-what-the-work-must-achieve"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The typed form starts by mention everywhere, by the bare prefix in direct messages, and by the bare prefix in servers when the switch is on.",
            "ref": "architecture.md#77-typed-invocation",
            "excerpt": {
              "ref": "architecture.md#77-typed-invocation",
              "heading": "7.7 Typed invocation",
              "paragraph": "Owns. The way from a message to a command path and bound arguments: the prefix policy, the aliases, path resolution and the argument parser.",
              "hash": "894155ff27a3"
            }
          },
          {
            "text": "Aliases are declared in a contribution, and are typed unless marked for the slash form.",
            "ref": "architecture.md#77-typed-invocation",
            "excerpt": {
              "ref": "architecture.md#77-typed-invocation",
              "heading": "7.7 Typed invocation",
              "paragraph": "Owns. The way from a message to a command path and bound arguments: the prefix policy, the aliases, path resolution and the argument parser.",
              "hash": "894155ff27a3"
            }
          },
          {
            "text": "Path resolution is a pure function over the frozen tables, with a canonical path winning over an alias.",
            "ref": "architecture.md#77-typed-invocation",
            "excerpt": {
              "ref": "architecture.md#77-typed-invocation",
              "heading": "7.7 Typed invocation",
              "paragraph": "Owns. The way from a message to a command path and bound arguments: the prefix policy, the aliases, path resolution and the argument parser.",
              "hash": "894155ff27a3"
            }
          }
        ],
        "defense": "Every function here is pure, with what it looks up handed in, so the rules of the typed form are proved with no connection. It adds a setting, `core.prefix`, and a field of `BotConfig`, `typedPrefix`, and moves core's helper for near names to where both its users reach it.",
        "steps": [],
        "tests": [
          "Component: alias resolution and the prefix policy",
          "Deterministic: the alias and path tables"
        ],
        "leaves": [
          "The binding of the words that are left (unit 8)",
          "The reading of messages, which the bot runtime's router hands over (#7)"
        ],
        "risks": [
          "`core.prefix` and `typed.prefix` are fixed for good: this unit fixes both before any release",
          "Every received message meets the prefix policy: its first tests need no lookup"
        ],
        "source": "architecture.md §7.7 · §13.1 unit 7",
        "link": "architecture.md#77-typed-invocation"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #116; its run has not started. No other unit blocks it."
      }
    },
    {
      "id": "typed-parser",
      "group": "Typed commands",
      "name": "Argument parser",
      "system": "command-model",
      "where": "`bottools-core`: `command.typed`",
      "unit": {
        "n": 8,
        "slug": "typed-parser",
        "title": "Typed commands: the argument parser",
        "blockedBy": [
          116
        ],
        "issue": 117,
        "dates": {
          "created": "2026-12-28",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "No code binds the words of a message to a command's options. The old parser lowercases the whole message, drops every word that starts with `@` or `#`, and splits at each space.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/main/Parser.kt:19` — the whole message lowercased",
          "`legacy/src/main/kotlin/bottools/main/Parser.kt:36` — words that start with `#` or `@` dropped"
        ],
        "source": "architecture.md §9.4",
        "link": "architecture.md#94-adoption-verdicts"
      },
      "options": [
        {
          "id": "pure-parser-one-input",
          "name": "A pure function over one input value, binding options by position and by name",
          "verdict": "accepted",
          "summary": "Quotes are honoured and one greedy last text takes the rest. A bare role or channel id is looked up through the internal `EntityResolver`, over the event's own server.",
          "source": "architecture.md §7.7",
          "link": "architecture.md#77-typed-invocation"
        },
        {
          "id": "parser-parameter-list",
          "name": "A parser that takes its inputs as a list of parameters",
          "verdict": "declined",
          "why": "A later input would break its callers; one value can gain a member.",
          "source": "architecture.md §7.7",
          "link": "architecture.md#77-typed-invocation"
        },
        {
          "id": "fetching-entity-resolver",
          "name": "An `EntityResolver` that fetches the entity a word names",
          "verdict": "declined",
          "why": "It belongs to options that yield JDA entities. With ids, the event's own server says whether a bare id is a role or a channel, with no call to Discord.",
          "source": "architecture.md §15",
          "link": "architecture.md#15-considerations"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The argument parser binds a leaf's options by position and by name, as a pure function.",
            "ref": "architecture.md#77-typed-invocation",
            "excerpt": {
              "ref": "architecture.md#77-typed-invocation",
              "heading": "7.7 Typed invocation",
              "paragraph": "Owns. The way from a message to a command path and bound arguments: the prefix policy, the aliases, path resolution and the argument parser.",
              "hash": "894155ff27a3"
            }
          },
          {
            "text": "A person, a role and a channel are read from a mention or an id.",
            "ref": "architecture.md#77-typed-invocation",
            "excerpt": {
              "ref": "architecture.md#77-typed-invocation",
              "heading": "7.7 Typed invocation",
              "paragraph": "Owns. The way from a message to a command path and bound arguments: the prefix policy, the aliases, path resolution and the argument parser.",
              "hash": "894155ff27a3"
            }
          },
          {
            "text": "The parser's inputs are one value that can gain a member.",
            "ref": "architecture.md#77-typed-invocation",
            "excerpt": {
              "ref": "architecture.md#77-typed-invocation",
              "heading": "7.7 Typed invocation",
              "paragraph": "Owns. The way from a message to a command path and bound arguments: the prefix policy, the aliases, path resolution and the argument parser.",
              "hash": "894155ff27a3"
            }
          }
        ],
        "defense": "Internal to `bottools-core`, and pure. Nothing is lowercased and no word is dropped, the two faults of the old parser, and the typed form accepts only the roles and channels the slash form's picker would offer.",
        "steps": [],
        "tests": [
          "Component: the whole way from a trigger's text to a parsed invocation, with a fake `EntityResolver`"
        ],
        "leaves": [
          "`EntityResolver` over the event's own server (unit 12)",
          "The channel's reserved group as an input (unit 21)"
        ],
        "risks": [
          "A channel or a role is never found by its name: a mention or an id names it"
        ],
        "source": "architecture.md §7.7 · §13.1 unit 8",
        "link": "architecture.md#77-typed-invocation"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #117; its run has not started. It starts once #116 has landed."
      }
    },
    {
      "id": "personal-settings",
      "group": "A person's own settings",
      "name": "Personal settings",
      "system": "settings",
      "where": "`bottools-core`: `setting`",
      "unit": {
        "n": 9,
        "slug": "personal-settings",
        "title": "Typed access to a person's own value in the key-value store",
        "blockedBy": [],
        "issue": 118,
        "dates": {
          "created": "2026-12-28",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "A person's own value has no typed access. `PluginKvStore` keeps texts under a plugin, an owner and a key, while the typed `read`, `write` and their kin exist for a server's settings alone.",
        "evidence": [
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/PluginKvStore.kt:71` — a store of texts, with no typed access",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/KvOwner.kt:18` — the owners a value can have, a person and a member of a server among them",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/setting/SettingAccess.kt:41` — typed access, for a server's setting"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-the-repository"
      },
      "options": [
        {
          "id": "personal-setting-key",
          "name": "`PersonalSetting<T>`, a typed key that says whose value it is, with the access a server's setting has",
          "verdict": "accepted",
          "summary": "The value belongs to a member of one server or to a person everywhere. `read`, `write`, `readFormatted`, `writeParsed` and `clear` stand on `PluginKvStore`.",
          "source": "architecture.md §7.18",
          "link": "architecture.md#718-additions-to-the-rest-of-core"
        },
        {
          "id": "silent-default-for-broken-text",
          "name": "A default in place of a stored text that does not decode",
          "verdict": "declined",
          "why": "It would hide a broken row; such a text is reported as `Corrupt`.",
          "source": "architecture.md §7.18",
          "link": "architecture.md#718-additions-to-the-rest-of-core"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`PersonalSetting<T>` is a typed key for a person's own value, belonging to a member of one server or to a person everywhere.",
            "ref": "architecture.md#718-additions-to-the-rest-of-core",
            "excerpt": {
              "ref": "architecture.md#718-additions-to-the-rest-of-core",
              "heading": "7.18 Additions to the rest of core",
              "paragraph": "Nothing of this library is released, so an addition to core's surface breaks no consumer. Each renews `bottools-core/api/bottools-core.api` where the dump records it.",
              "hash": "72f07ca8f2f8"
            }
          },
          {
            "text": "Typed access to `PluginKvStore` stands beside the four functions that serve a server's setting.",
            "ref": "architecture.md#718-additions-to-the-rest-of-core",
            "excerpt": {
              "ref": "architecture.md#718-additions-to-the-rest-of-core",
              "heading": "7.18 Additions to the rest of core",
              "paragraph": "Nothing of this library is released, so an addition to core's surface breaks no consumer. Each renews `bottools-core/api/bottools-core.api` where the dump records it.",
              "hash": "72f07ca8f2f8"
            }
          }
        ],
        "defense": "Additive in core's `setting`, using nothing of the command model, so it can land at any time. It gives a person's own value the typed access a server's setting has, over a store that exists.",
        "steps": [],
        "tests": [
          "Typed access tested against `InMemoryStorage`"
        ],
        "leaves": [
          "The commands over a person's own value (unit 16)"
        ],
        "risks": [
          "A stored text that does not decode could pass for a default: it is reported as `Corrupt`"
        ],
        "source": "architecture.md §7.18 · §13.1 unit 9",
        "link": "architecture.md#718-additions-to-the-rest-of-core"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #118; its run has not started. No other unit blocks it."
      }
    },
    {
      "id": "command-context",
      "group": "Running a command",
      "name": "Context and replies",
      "system": "command-model",
      "where": "`bottools-core`: `command.context`, `command.message`, `config`",
      "unit": {
        "n": 10,
        "slug": "command-context",
        "title": "The command context: replies, and acknowledgement on a deadline",
        "blockedBy": [
          111,
          114
        ],
        "issue": 119,
        "dates": {
          "created": "2026-12-28",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "An invocation has no context of its own and no reply that knows Discord's deadline. The old library keeps the reply on the shared command object and sends with blocking calls.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/commands/Command.kt:87` — the reply kept on the shared command",
          "`legacy/src/main/kotlin/bottools/botactions/BotAction.kt:28` — a blocking send",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/config/BotConfig.kt:35` — the configuration, with no field for a deadline"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-the-repository"
      },
      "options": [
        {
          "id": "one-lock-one-timer",
          "name": "One lock around the acknowledgement's state, a timer counted from the event's arrival, and two internal ports",
          "verdict": "accepted",
          "summary": "An automatic deferral after 2 seconds by default. What a person sees is the same whether the timer or the handler was first, and a private reply never reaches a channel.",
          "source": "architecture.md §7.8",
          "link": "architecture.md#78-the-context-and-its-replies"
        },
        {
          "id": "jda-flag-or-compare-and-set",
          "name": "JDA's acknowledgement flag as the state, or a bare compare-and-set",
          "verdict": "declined",
          "why": "The flag stays set when a request fails or is cancelled, and the loser of a compare-and-set still has to wait for the winner's outcome.",
          "wins": "a state of one value with nothing to wait for",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        },
        {
          "id": "deadline-from-creation-time",
          "name": "A deadline counted from the interaction's creation time",
          "verdict": "declined",
          "why": "It is read on the host's clock: a host that runs behind defers late, and one that runs ahead defers at once.",
          "wins": "a measured delivery delay that the margin does not cover; it then joins as a second bound",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        },
        {
          "id": "messenger-as-port",
          "name": "The messenger declared here, as the port for what is sent outside an event",
          "verdict": "declined",
          "why": "The messenger is the bot runtime's seam, with its own failure kinds and a consumer who may replace it. The context needs three operations.",
          "wins": "a command model that posts to channels of its own accord",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        },
        {
          "id": "acknowledgement-model-checker",
          "name": "A model checker for the acknowledgement",
          "verdict": "declined",
          "why": "A lock puts the two contenders in one order or the other by construction, which the ordered cases cover.",
          "wins": "a state changed without a lock",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        },
        {
          "id": "old-base-helpers",
          "name": "The old base's list of mentioned members and its embed helpers, carried over",
          "verdict": "declined",
          "why": "No planned command reads the list, a reply is JDA's own type, and the default footer needs the bot's name, which the command model does not hold.",
          "source": "architecture.md §15",
          "link": "architecture.md#15-considerations"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The context carries everything of one invocation, and each reply operation returns a `Result`.",
            "ref": "architecture.md#78-the-context-and-its-replies",
            "excerpt": {
              "ref": "architecture.md#78-the-context-and-its-replies",
              "heading": "7.8 The context and its replies",
              "paragraph": "Owns. Everything of one invocation, the reply operations, the acknowledgement's state and its timer.",
              "hash": "9dc294558798"
            }
          },
          {
            "text": "The timer and every reply operation take one lock around the acknowledgement's state.",
            "ref": "architecture.md#78-the-context-and-its-replies",
            "excerpt": {
              "ref": "architecture.md#78-the-context-and-its-replies",
              "heading": "7.8 The context and its replies",
              "paragraph": "Owns. Everything of one invocation, the reply operations, the acknowledgement's state and its timer.",
              "hash": "9dc294558798"
            }
          },
          {
            "text": "The deadline counts from the moment the event reached the process, and is 2 seconds by default.",
            "ref": "architecture.md#78-the-context-and-its-replies",
            "excerpt": {
              "ref": "architecture.md#78-the-context-and-its-replies",
              "heading": "7.8 The context and its replies",
              "paragraph": "Owns. Everything of one invocation, the reply operations, the acknowledgement's state and its timer.",
              "hash": "9dc294558798"
            }
          },
          {
            "text": "A private reply never reaches a channel.",
            "ref": "architecture.md#78-the-context-and-its-replies",
            "excerpt": {
              "ref": "architecture.md#78-the-context-and-its-replies",
              "heading": "7.8 The context and its replies",
              "paragraph": "Owns. Everything of one invocation, the reply operations, the acknowledgement's state and its timer.",
              "hash": "9dc294558798"
            }
          }
        ],
        "defense": "The unit that keeps Discord's 3 seconds. One lock held until Discord has answered lets the loser of the race know what the winner did, so a person sees the same whether the timer or the handler came first. It adds `BotConfig.answerDeadline`.",
        "steps": [],
        "tests": [
          "Component, on virtual time: every operation in every state, for the slash and the typed form",
          "A recording port in the test fixtures, which the dispatcher's tests and the fake context use"
        ],
        "leaves": [
          "JDA's side of the reply port (unit 12)",
          "The port for what is sent outside an event, over the bot runtime's messenger (#7)"
        ],
        "risks": [
          "Discord's 3 seconds start at an instant no source names: the default leaves a second, and `Immediate` serves a bot whose events arrive late",
          "A private follow-up after a public deferral rests on reading Discord's documentation: one call confirms it before `1.0.0`, and a direct message replaces it otherwise"
        ],
        "source": "architecture.md §7.8 · §13.1 unit 10",
        "link": "architecture.md#78-the-context-and-its-replies"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #119; its run has not started. It starts once #114 has landed."
      }
    },
    {
      "id": "command-dispatcher",
      "group": "Running a command",
      "name": "Dispatcher",
      "system": "command-model",
      "where": "`bottools-core`: `command.dispatch`, `logging`",
      "unit": {
        "n": 11,
        "slug": "command-dispatcher",
        "title": "The dispatcher: one path from an invocation to its handler",
        "blockedBy": [
          115,
          117,
          119
        ],
        "issue": 120,
        "dates": {
          "created": "2026-12-28",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "Nothing takes an invocation from its arrival to its handler. The old bot looks a command up by name for each kind of event, shows failures for typed messages alone, and fails on a slash command it does not know.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/main/Bot.kt:150` — the typed path, with its own replies for a failure",
          "`legacy/src/main/kotlin/bottools/main/Bot.kt:177` — the slash path, which throws on an unknown name",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/logging/CoreEvents.kt:14` — core's named events, none of them for a command"
        ],
        "source": "architecture.md §9.4",
        "link": "architecture.md#94-adoption-verdicts"
      },
      "options": [
        {
          "id": "one-path-context-first",
          "name": "One internal path for every invocation, with the context made first and access decided before the options are bound",
          "verdict": "accepted",
          "summary": "Resolve, context and timer, access, checks, binding, cooldown, handler. Every refusal and failure is worded by `CommandMessages` or logged as a named event.",
          "source": "architecture.md §7.9",
          "link": "architecture.md#79-the-dispatcher"
        },
        {
          "id": "context-after-binding",
          "name": "Resolve, bind and check first, and start the timer after that",
          "verdict": "declined",
          "why": "The deadline would not count from the event's arrival, and a person could learn a command's arguments from a command they may not use.",
          "source": "architecture.md §11.1",
          "link": "architecture.md#111-the-parent-architecture"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "One internal path runs every invocation: resolution, the context, the access decision, the checks, binding, the cooldown, the handler.",
            "ref": "architecture.md#79-the-dispatcher",
            "excerpt": {
              "ref": "architecture.md#79-the-dispatcher",
              "heading": "7.9 The dispatcher",
              "paragraph": "Owns. The one path of every invocation, the presentation of its failures, and the named events of the command model.",
              "hash": "5d230b461069"
            }
          },
          {
            "text": "Every refusal and failure is shown through `CommandMessages`.",
            "ref": "architecture.md#79-the-dispatcher",
            "excerpt": {
              "ref": "architecture.md#79-the-dispatcher",
              "heading": "7.9 The dispatcher",
              "paragraph": "Owns. The one path of every invocation, the presentation of its failures, and the named events of the command model.",
              "hash": "5d230b461069"
            }
          }
        ],
        "defense": "Internal to `bottools-core`. Access is decided before the options are bound, so nobody learns a command's arguments from a command they may not use, and the deadline counts from the event's arrival because the context is made first.",
        "steps": [],
        "tests": [
          "The path over the recording port, each refusal and failure included",
          "The table of events in `docs/logging-events.md` stays equal to `CoreEvents`, with each new event logged with every field"
        ],
        "leaves": [
          "The shorter paths of suggestions (unit 17) and of clicks (unit 19)",
          "A JDA listener and a coroutine scope, which are the bot runtime's (#7)"
        ],
        "risks": [
          "Concurrent invocations of one definition: each runs in its caller's coroutine with its own context, and the cooldown's table is the only shared state that changes"
        ],
        "source": "architecture.md §7.9 · §13.1 unit 11",
        "link": "architecture.md#79-the-dispatcher"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #120; its run has not started. It starts once #115, #117 and #119 have landed."
      }
    },
    {
      "id": "jda-adapters",
      "group": "Running a command",
      "name": "JDA adapters",
      "system": "command-model",
      "where": "`bottools-core`: `command.jda` · `gradle/libs.versions.toml`",
      "unit": {
        "n": 12,
        "slug": "jda-adapters",
        "title": "The JDA adapters: events in, replies out",
        "blockedBy": [
          120
        ],
        "issue": 121,
        "dates": {
          "created": "2026-12-28",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "No code turns a JDA event into an invocation or a reply into a JDA request. The build has no mocking library to test such code with.",
        "evidence": [
          "`gradle/libs.versions.toml:2` — JDA 6.7.0, with no entry for MockK in the catalog",
          "`bottools-core/build.gradle.kts:14` — the module's test dependencies, without one",
          "`research/testing-without-discord.md` F4 — JDA's interfaces cannot usefully be implemented by hand"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-the-repository"
      },
      "options": [
        {
          "id": "two-thin-adapters",
          "name": "Two thin reply adapters and one event mapping, tested with strict mocks and once each through real JDA objects",
          "verdict": "accepted",
          "summary": "An adapter extracts and calls, and pure code does the rest. MockK joins as a test dependency of `bottools-core` alone.",
          "source": "architecture.md §7.16",
          "link": "architecture.md#716-the-jda-adapters"
        },
        {
          "id": "mocked-events-everywhere",
          "name": "Mocks of JDA's events in every test of a reply",
          "verdict": "declined",
          "why": "It ties every reply test to the spelling of JDA's call chains.",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        },
        {
          "id": "request-capture-everywhere",
          "name": "JDA's request capture in every test of a reply",
          "verdict": "declined",
          "why": "It needs JDA's internal classes and hand-written payloads.",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Two thin adapters map JDA's events to a plain invocation and carry the replies out.",
            "ref": "architecture.md#716-the-jda-adapters",
            "excerpt": {
              "ref": "architecture.md#716-the-jda-adapters",
              "heading": "7.16 The JDA adapters",
              "paragraph": "Owns. The only code of the command model that meets a JDA event or a JDA request: the mapping from an event to an invocation, and the two implementations of the reply port.",
              "hash": "cb256e5bcb6b"
            }
          },
          {
            "text": "One interaction and one message run through real JDA objects in the integration set.",
            "ref": "architecture.md#716-the-jda-adapters",
            "excerpt": {
              "ref": "architecture.md#716-the-jda-adapters",
              "heading": "7.16 The JDA adapters",
              "paragraph": "Owns. The only code of the command model that meets a JDA event or a JDA request: the mapping from an event to an invocation, and the two implementations of the reply port.",
              "hash": "cb256e5bcb6b"
            }
          },
          {
            "text": "MockK is declared as a test dependency of `bottools-core`.",
            "ref": "architecture.md#53-third-party-libraries",
            "excerpt": {
              "ref": "architecture.md#53-third-party-libraries",
              "heading": "5.3 Third-party libraries",
              "paragraph": "The build framework's catalog names no mocking library, so MockK is declared in `gradle/libs.versions.toml`. It brings `kotlin-reflect` to the tests' classpath alone. No published runtime classpath changes.",
              "hash": "3bc4caa47a2d"
            }
          }
        ],
        "defense": "The only code of the command model that meets JDA's events and requests, kept to one call chain for each method, so a change of JDA is met in one place. MockK is a test dependency and reaches no published classpath.",
        "steps": [],
        "tests": [
          "Component: the mapping and the two adapters, with strict mocks",
          "Integration: one interaction and one message through real JDA objects"
        ],
        "leaves": [
          "The mapping of the request for suggestions, the menus and the components (units 17, 18 and 19)",
          "The move to JDA 6.8.0 or later (#7)"
        ],
        "risks": [
          "MockK 1.14.13 has three faults that are fixed in no release: values, JDA's builders and functions that return a type parameter are never mocked",
          "MockK on Java 21 and Kotlin 2.5.0 is assumed: if it fails, the adapters are tested through JDA's own request capture"
        ],
        "source": "architecture.md §7.16 · §13.1 unit 12",
        "link": "architecture.md#716-the-jda-adapters"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #121; its run has not started. It starts once #120 has landed."
      }
    },
    {
      "id": "fake-context",
      "group": "Running a command",
      "name": "Fake context",
      "system": "command-model",
      "where": "`bottools-core`: its test fixtures",
      "unit": {
        "n": 13,
        "slug": "fake-context",
        "title": "The fake context, and the proof that invocations do not interfere",
        "blockedBy": [
          112,
          120
        ],
        "issue": 122,
        "dates": {
          "created": "2026-12-28",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "A handler cannot be run without Discord. The test fixtures hold the storage contract suite alone, and nothing proves that overlapping invocations of one command stay apart, the fault of the old commands.",
        "evidence": [
          "`bottools-core/src/testFixtures/kotlin/com/spartanlabs/testing/support/bottools/storage/` — the eight files of the fixtures",
          "`legacy/src/main/kotlin/bottools/commands/Command.kt:64` — an invocation's data on the shared command"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-the-repository"
      },
      "options": [
        {
          "id": "real-context-over-recording-port",
          "name": "The library's own context over a recording port and `InMemoryStorage`, with a forced overlap of invocations",
          "verdict": "accepted",
          "summary": "The reply rules exist once and cannot drift. Several hundred invocations of one definition park in its handler, and a command that keeps a value in a field is the control.",
          "source": "architecture.md §7.17",
          "link": "architecture.md#717-the-fake-context-and-the-tests"
        },
        {
          "id": "second-context-as-fake",
          "name": "A second implementation of `CommandContext` as the fake",
          "verdict": "declined",
          "why": "The reply rules would exist twice and drift.",
          "wins": "a context with no rules of its own",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        },
        {
          "id": "publish-the-fake-now",
          "name": "The fake context published with this work",
          "verdict": "declined",
          "why": "Publishing the fixtures is #17, which settles its public face.",
          "source": "architecture.md §4",
          "link": "architecture.md#4-non-goals"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The fake context is the library's own context over a recording port, in the unpublished test fixtures.",
            "ref": "architecture.md#717-the-fake-context-and-the-tests",
            "excerpt": {
              "ref": "architecture.md#717-the-fake-context-and-the-tests",
              "heading": "7.17 The fake context and the tests",
              "paragraph": "Owns. The way a handler, a request for suggestions and a click are run without Discord.",
              "hash": "93830478f380"
            }
          },
          {
            "text": "Several hundred overlapping invocations of one definition each report their own values, with a faulty command as the control.",
            "ref": "architecture.md#717-the-fake-context-and-the-tests",
            "excerpt": {
              "ref": "architecture.md#717-the-fake-context-and-the-tests",
              "heading": "7.17 The fake context and the tests",
              "paragraph": "Owns. The way a handler, a request for suggestions and a click are run without Discord.",
              "hash": "93830478f380"
            }
          }
        ],
        "defense": "Test fixtures and tests alone, in no publication. The fake is the library's own context over a recording port, so the reply rules exist once. The later units and the other modules of this build run their commands through it, and #8's `online-command` waits for it.",
        "steps": [],
        "tests": [
          "Nonfunctional: several hundred invocations of one definition forced to overlap, for a command of each style, with a faulty command as the control",
          "Nonfunctional: the timer and the handler released together many times",
          "Handlers compared by running them, in the table of both styles"
        ],
        "leaves": [
          "Publishing the fixtures, and the fake's public face with them (#17)"
        ],
        "risks": [
          "Nothing outside this build can use the fake until #17: MagicBot tests a handler through a context of its own until then"
        ],
        "source": "architecture.md §7.17 · §13.1 unit 13",
        "link": "architecture.md#717-the-fake-context-and-the-tests"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #122; its run has not started. It starts once #120 has landed."
      }
    },
    {
      "id": "command-help",
      "group": "Help and settings",
      "name": "Help",
      "system": "command-model",
      "where": "`bottools-core`: `command.help`, `command.message`",
      "unit": {
        "n": 14,
        "slug": "command-help",
        "title": "Help generated from the tree",
        "blockedBy": [
          122
        ],
        "issue": 123,
        "dates": {
          "created": "2026-12-28",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "Help cannot be made from a definition. The old `help` lists every command to everyone, from a text each command assembles or states for itself.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/commands/HelpCommand.kt:33` — every command listed, whoever asks",
          "`legacy/src/main/kotlin/bottools/commands/Command.kt:120` — the text assembled in each command's constructor"
        ],
        "source": "architecture.md §9.3",
        "link": "architecture.md#93-the-old-command-kinds"
      },
      "options": [
        {
          "id": "renderer-over-the-tree",
          "name": "`HelpRenderer`, a pure function of the tree that shows a person only what they may use",
          "verdict": "accepted",
          "summary": "It asks the access decision and the checks for every node, and never the cooldown. A group typed alone and the bot's mention alone show a page.",
          "source": "architecture.md §7.11",
          "link": "architecture.md#711-help"
        },
        {
          "id": "help-command-here",
          "name": "The `help` command declared by the command model",
          "verdict": "declined",
          "why": "The command model registers nothing: the built-in `help` command is the bot runtime's (#7), on this renderer.",
          "source": "architecture.md §4",
          "link": "architecture.md#4-non-goals"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Help is rendered from the tree as a pure function.",
            "ref": "architecture.md#711-help",
            "excerpt": {
              "ref": "architecture.md#711-help",
              "heading": "7.11 Help",
              "paragraph": "Owns. The rendering of what a person may use, as a pure function of the tree.",
              "hash": "765ebb71a0db"
            }
          },
          {
            "text": "A help page shows a person only the commands they may use.",
            "ref": "architecture.md#711-help",
            "excerpt": {
              "ref": "architecture.md#711-help",
              "heading": "7.11 Help",
              "paragraph": "Owns. The rendering of what a person may use, as a pure function of the tree.",
              "hash": "765ebb71a0db"
            }
          }
        ],
        "defense": "Additive in `bottools-core`. Help is generated from the definition, so it cannot say something else than the command does, and it asks the same access decision and checks the dispatcher asks.",
        "steps": [],
        "tests": [
          "Component: the renderer as a pure function",
          "The help page in the table of both styles"
        ],
        "leaves": [
          "The `help` command itself, and who may run it (#7)"
        ],
        "risks": [
          "A help page could tell a person of commands they may not use: the decision and the checks are asked for every node"
        ],
        "source": "architecture.md §7.11 · §13.1 unit 14",
        "link": "architecture.md#711-help"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #123; its run has not started. It starts once #122 has landed."
      }
    },
    {
      "id": "setting-commands",
      "group": "Help and settings",
      "name": "Commands for a setting",
      "system": "command-model",
      "where": "`bottools-core`: `command.setting`",
      "unit": {
        "n": 15,
        "slug": "setting-commands",
        "title": "Commands for a setting: the five verbs and the property command",
        "blockedBy": [
          122
        ],
        "issue": 124,
        "dates": {
          "created": "2026-12-28",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "A setting has no commands. `Setting<T>` holds no description and no rule about who may change it, and the old `PropertyCommand` reads and writes a text variable of the bot through `kotlin-reflect`.",
        "evidence": [
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/setting/Setting.kt:15` — what a setting does not hold",
          "`legacy/src/main/kotlin/bottools/commands/PropertyCommand.kt:6` — a command over a `String?` variable",
          "`legacy/src/main/kotlin/bottools/commands/PropertyCommand.kt:12` — the variable read by reflection"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-the-repository"
      },
      "options": [
        {
          "id": "verbs-over-a-setting",
          "name": "Five verbs as parts over a `Setting<T>`, and `PropertyCommand<T>`, created as it is or extended",
          "verdict": "accepted",
          "summary": "`get`, `set`, `clear`, `enable` and `disable` act on the setting they are given. A property command is named by an argument or after the variable that holds its setting, and only administrators may use it.",
          "source": "architecture.md §7.14",
          "link": "architecture.md#714-commands-for-a-setting"
        },
        {
          "id": "verbs-on-every-group",
          "name": "The verbs as members of every group base as well",
          "verdict": "declined",
          "why": "Five more members in a set that closes at `1.0.0`, five common names taken from every group a consumer writes, and each a second copy of a factory the builder needs anyway.",
          "source": "architecture.md §15",
          "link": "architecture.md#15-considerations"
        },
        {
          "id": "verbs-as-names-only",
          "name": "A verb as a named subcommand whose behaviour the command supplies",
          "verdict": "declined",
          "why": "A plain `leaf(\"enable\", …)` already gives that.",
          "source": "architecture.md §15",
          "link": "architecture.md#15-considerations"
        },
        {
          "id": "codec-describes-itself",
          "name": "The codec says what it accepts, so that a setting's `set` derives its option",
          "verdict": "declined",
          "why": "A new member on a Supported Extension and on thirteen supplied codecs, and a derived option still needs a name and a description.",
          "wins": "a consumer that needs a setting's type with no option at hand",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        },
        {
          "id": "reference-read-at-construction",
          "name": "A property command that reads its reference while the enclosing command is constructed",
          "verdict": "declined",
          "why": "A variable declared below the code that wraps it, or overridden in a subclass, is then read as nothing, and no error says so.",
          "wins": "a compiler diagnostic for a property read before it is initialised",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        },
        {
          "id": "plain-variable",
          "name": "A property command over a plain variable of the bot, or one that holds a server's value",
          "verdict": "declined",
          "why": "A value belongs to a server or to a person and is stored. A getter cannot suspend and cannot be told which server is meant.",
          "wins": "a value of the whole bot that its owner changes while the bot runs",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        },
        {
          "id": "setting-command-name",
          "name": "The name `SettingCommand<T>`",
          "verdict": "declined",
          "why": "The old name is how the kind is known, and it can again wrap the variable that holds a setting.",
          "source": "architecture.md §15",
          "link": "architecture.md#15-considerations"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The five verbs are factories of parts, each acting on the setting it is given.",
            "ref": "architecture.md#714-commands-for-a-setting",
            "excerpt": {
              "ref": "architecture.md#714-commands-for-a-setting",
              "heading": "7.14 Commands for a setting",
              "paragraph": "Owns. The ready-made subcommands of a setting, a server's or a person's own.",
              "hash": "4081dd5948e3"
            }
          },
          {
            "text": "`PropertyCommand<T>` is a group named after its setting, with `get` and `set` from its constructor and `clear` added by a subclass.",
            "ref": "architecture.md#714-commands-for-a-setting",
            "excerpt": {
              "ref": "architecture.md#714-commands-for-a-setting",
              "heading": "7.14 Commands for a setting",
              "paragraph": "Owns. The ready-made subcommands of a setting, a server's or a person's own.",
              "hash": "4081dd5948e3"
            }
          },
          {
            "text": "A property command is named by an argument, or after the variable that holds its setting.",
            "ref": "architecture.md#714-commands-for-a-setting",
            "excerpt": {
              "ref": "architecture.md#714-commands-for-a-setting",
              "heading": "7.14 Commands for a setting",
              "paragraph": "Owns. The ready-made subcommands of a setting, a server's or a person's own.",
              "hash": "4081dd5948e3"
            }
          },
          {
            "text": "The commands of a server's setting are for administrators and are server-only.",
            "ref": "architecture.md#714-commands-for-a-setting",
            "excerpt": {
              "ref": "architecture.md#714-commands-for-a-setting",
              "heading": "7.14 Commands for a setting",
              "paragraph": "Owns. The ready-made subcommands of a setting, a server's or a person's own.",
              "hash": "4081dd5948e3"
            }
          }
        ],
        "defense": "The rebuilt `PropertyCommand`, over a stored `Setting<T>` and with no reflection library. The parts are written against the public scope alone, so they are also the worked examples of a ready-made part.",
        "steps": [],
        "tests": [
          "Through the fake context against `InMemoryStorage`, in both styles and from a module other than core",
          "A probe of the form over a reference, on the library's own types",
          "The registration of a group named after a variable, in the expected files"
        ],
        "leaves": [
          "The commands of a person's own setting (unit 16)",
          "The registry that refuses two settings under one key (#7)",
          "`defaultrole` and `welcomemessage` themselves (#11)"
        ],
        "risks": [
          "A refactoring that renames the variable renames the command: the stored key does not move, and a name can be given beside the reference",
          "The form over a reference held on Kotlin 2.4.0 with stand-ins: if it needs `kotlin-reflect` here, the form with a name and a setting stays alone"
        ],
        "source": "architecture.md §7.14 · §13.1 unit 15",
        "link": "architecture.md#714-commands-for-a-setting"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #124; its run has not started. It starts once #122 has landed."
      }
    },
    {
      "id": "personal-setting-commands",
      "group": "Help and settings",
      "name": "Commands for a person's own setting",
      "system": "command-model",
      "where": "`bottools-core`: `command.setting`",
      "unit": {
        "n": 16,
        "slug": "personal-setting-commands",
        "title": "Commands for a person's own setting",
        "blockedBy": [
          118,
          124
        ],
        "issue": 125,
        "dates": {
          "created": "2026-12-28",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "A person's own setting has no commands. The old `TargetablePropertyCommand` takes an optional person and lets anyone read and change anyone's value.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/commands/PropertyCommand.kt:31` — the old command over a variable, with an optional person",
          "`legacy/src/main/kotlin/bottools/commands/PropertyCommand.kt:33` — its `set` for another person, with no check"
        ],
        "source": "architecture.md §9.3",
        "link": "architecture.md#93-the-old-command-kinds"
      },
      "options": [
        {
          "id": "owner-kind-decides",
          "name": "The verbs over a `PersonalSetting<T>`, and `PersonalPropertyCommand<T>`, with whose value it is deciding who may change it",
          "verdict": "accepted",
          "summary": "Anyone sees another person's value unless the definition hides it. An administrator changes a value that belongs to their own server, and a value that holds everywhere is changed by its owner alone.",
          "source": "architecture.md §7.14",
          "link": "architecture.md#714-commands-for-a-setting"
        },
        {
          "id": "anyone-changes-anyone",
          "name": "Anyone sees and changes anyone's value, as in the old library",
          "verdict": "declined",
          "why": "A person changes only their own value; an administrator also changes one that belongs to a member of their own server.",
          "source": "architecture.md §1.1",
          "link": "architecture.md#11-what-the-work-must-achieve"
        },
        {
          "id": "targetable-name",
          "name": "The name `TargetablePropertyCommand`",
          "verdict": "declined",
          "why": "The old name says that a person can be named, and the new one whose value it is.",
          "source": "architecture.md §15",
          "link": "architecture.md#15-considerations"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`PersonalPropertyCommand<T>` stands over a person's own value.",
            "ref": "architecture.md#714-commands-for-a-setting",
            "excerpt": {
              "ref": "architecture.md#714-commands-for-a-setting",
              "heading": "7.14 Commands for a setting",
              "paragraph": "Owns. The ready-made subcommands of a setting, a server's or a person's own.",
              "hash": "4081dd5948e3"
            }
          },
          {
            "text": "Anyone reads anyone's value unless the definition hides it, and changes only their own.",
            "ref": "architecture.md#714-commands-for-a-setting",
            "excerpt": {
              "ref": "architecture.md#714-commands-for-a-setting",
              "heading": "7.14 Commands for a setting",
              "paragraph": "Owns. The ready-made subcommands of a setting, a server's or a person's own.",
              "hash": "4081dd5948e3"
            }
          },
          {
            "text": "An administrator reads and changes a value that belongs to a member of their own server.",
            "ref": "architecture.md#714-commands-for-a-setting",
            "excerpt": {
              "ref": "architecture.md#714-commands-for-a-setting",
              "heading": "7.14 Commands for a setting",
              "paragraph": "Owns. The ready-made subcommands of a setting, a server's or a person's own.",
              "hash": "4081dd5948e3"
            }
          }
        ],
        "defense": "The rebuilt `TargetablePropertyCommand`. Who may read and change whose value follows from whose value it is, so a definition cannot get it wrong, and a value that holds in every server has no way to be changed for someone else.",
        "steps": [],
        "tests": [
          "A test for every case of who reads and who changes whose value, for the two kinds of owner"
        ],
        "leaves": [
          "The weather plugin's `units` setting, and where its commands stand (#14)"
        ],
        "risks": [
          "A grant could reach another person's value that holds everywhere: that case is decided before the seam is asked"
        ],
        "source": "architecture.md §7.14 · §13.1 unit 16",
        "link": "architecture.md#714-commands-for-a-setting"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #125; its run has not started. It starts once #118 and #124 have landed."
      }
    },
    {
      "id": "command-suggestions",
      "group": "Suggestions, menus and components",
      "name": "Suggestions",
      "system": "command-model",
      "where": "`bottools-core`: `command.option`, `command.dispatch`",
      "unit": {
        "n": 17,
        "slug": "command-suggestions",
        "title": "Suggestions while a person types",
        "blockedBy": [
          113,
          121,
          122
        ],
        "issue": 126,
        "dates": {
          "created": "2026-12-28",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "A command cannot offer suggestions while a person types. Discord wants an answer within 3 seconds that cannot be deferred, and none of the frameworks read runs a command's own checks before its source.",
        "evidence": [
          "`bottools-core/api/bottools-core.api` — names no `command` package",
          "`research/suggestions-while-typing.md` F1, F3 — what Discord allows, and its time limit",
          "`research/suggestions-while-typing.md` F5 — six frameworks, none of which checks first"
        ],
        "source": "architecture.md §2.3",
        "link": "architecture.md#23-verified-outside-world-facts-the-design-rests-on"
      },
      "options": [
        {
          "id": "source-on-the-option",
          "name": "A source declared on the option, asked only after access and the checks, under one cut-off from arrival",
          "verdict": "accepted",
          "summary": "The text, whole-number and number factories alone take a source. A refusal, a failure and a late source all answer with an empty list, and the last two are logged.",
          "source": "architecture.md §7.10",
          "link": "architecture.md#710-suggestions"
        },
        {
          "id": "source-registry",
          "name": "A registry of suggestion sources by path and option name",
          "verdict": "declined",
          "why": "Texts that a rename breaks, and a second thing to validate.",
          "wins": "sources that must be replaced without touching a definition",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        },
        {
          "id": "suggestion-cache",
          "name": "A cache of suggestions in the library",
          "verdict": "declined",
          "why": "Discord's client caches by what was typed, and a shared cache whose key omits the server or the invoker leaks across them.",
          "wins": "a measured source too slow to ask again",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        },
        {
          "id": "checks-left-to-the-source",
          "name": "The checks left to each source, as in the frameworks read",
          "verdict": "declined",
          "why": "It leaves the leak to the author of every source.",
          "source": "architecture.md §7.10",
          "link": "architecture.md#710-suggestions"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A source of suggestions is declared on a text, a whole-number or a number option.",
            "ref": "architecture.md#710-suggestions",
            "excerpt": {
              "ref": "architecture.md#710-suggestions",
              "heading": "7.10 Suggestions",
              "paragraph": "Owns. The declaration of a source on an option, the context a source sees, and the answer to a request.",
              "hash": "5d8650d91286"
            }
          },
          {
            "text": "The dispatcher asks the access decision and the checks before it runs a source.",
            "ref": "architecture.md#710-suggestions",
            "excerpt": {
              "ref": "architecture.md#710-suggestions",
              "heading": "7.10 Suggestions",
              "paragraph": "Owns. The declaration of a source on an option, the context a source sees, and the answer to a request.",
              "hash": "5d8650d91286"
            }
          },
          {
            "text": "A refusal, a failure and a late source all answer with an empty list.",
            "ref": "architecture.md#710-suggestions",
            "excerpt": {
              "ref": "architecture.md#710-suggestions",
              "heading": "7.10 Suggestions",
              "paragraph": "Owns. The declaration of a source on an option, the context a source sees, and the answer to a request.",
              "hash": "5d8650d91286"
            }
          }
        ],
        "defense": "Additive in `bottools-core`. The library asks the access decision and the checks before a source runs, which none of the frameworks read does, so a source cannot leak what its command would refuse.",
        "steps": [],
        "tests": [
          "The dispatcher's path with its cut-off on virtual time, its trimming and its named events",
          "A request driven through the fake context",
          "The violation for choices beside a source, and the flag in the expected registration"
        ],
        "leaves": [
          "Which rows belong to the person who asks, which stays with the source",
          "The sources of the administration and feeds plugins (#13 and #15)"
        ],
        "risks": [
          "A slow source holds up the answer: one cut-off counts from the event's arrival, and an empty list answers"
        ],
        "source": "architecture.md §7.10 · §13.1 unit 17",
        "link": "architecture.md#710-suggestions"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #126; its run has not started. It starts once #121 and #122 have landed."
      }
    },
    {
      "id": "context-menus",
      "group": "Suggestions, menus and components",
      "name": "Context menus",
      "system": "command-model",
      "where": "`bottools-core`: `command.definition`, `command.jda`",
      "unit": {
        "n": 18,
        "slug": "context-menus",
        "title": "Context-menu entries: a person's and a message's menu",
        "blockedBy": [
          113,
          121,
          122
        ],
        "issue": 127,
        "dates": {
          "created": "2026-12-28",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "A command cannot be offered in the menu of a person or of a message. The old library has a class for a message's menu alone, which shares the state and the faults of its base.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/commands/MessageInteractionCommand.kt:6` — the old class for a message's menu",
          "`legacy/src/main/kotlin/bottools/main/Bot.kt:181` — a menu's command found by its name in lower case, without spaces"
        ],
        "source": "architecture.md §9.3",
        "link": "architecture.md#93-the-old-command-kinds"
      },
      "options": [
        {
          "id": "menu-nodes-and-entries",
          "name": "`UserMenu` and `MessageMenu` nodes in both styles, and a menu entry as a setting of a leaf",
          "verdict": "accepted",
          "summary": "A leaf's entry shares the leaf's function and names the option its target fills. The target stands on the context as a `MenuTarget`, apart from the invoker.",
          "source": "architecture.md §7.12",
          "link": "architecture.md#712-context-menu-entries"
        },
        {
          "id": "typed-form-of-a-menu",
          "name": "A typed form for a command that exists in the context menu alone",
          "verdict": "declined",
          "why": "Such a command has no options and acts on the person or message its menu was opened on; the frameworks read offer no typed form for one.",
          "source": "research/command-framework-prior-art.md",
          "link": "../research/command-framework-prior-art.md"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A command of a person's or a message's menu is a node in both styles, and a leaf can declare a menu entry of its own.",
            "ref": "architecture.md#712-context-menu-entries",
            "excerpt": {
              "ref": "architecture.md#712-context-menu-entries",
              "heading": "7.12 Context-menu entries",
              "paragraph": "Owns. The commands of a person's and of a message's context menu, alone or as a second way into a leaf.",
              "hash": "c89b3bea2795"
            }
          },
          {
            "text": "The target of a menu is on the context.",
            "ref": "architecture.md#712-context-menu-entries",
            "excerpt": {
              "ref": "architecture.md#712-context-menu-entries",
              "heading": "7.12 Context-menu entries",
              "paragraph": "Owns. The commands of a person's and of a message's context menu, alone or as a second way into a leaf.",
              "hash": "c89b3bea2795"
            }
          }
        ],
        "defense": "Additive in `bottools-core`: two more kinds of node in both styles, with the access, the checks and the replies every command has, so a menu is a second way to a handler and not a second kind of command.",
        "steps": [],
        "tests": [
          "The menus' rules at the freeze and their registration",
          "The mapping of the two menu events, and a menu invocation driven through the fake context"
        ],
        "leaves": [
          "A typed form for a command that exists in the menu alone"
        ],
        "risks": [
          "A leaf's entry whose other options cannot all be bound would fail when it is used: the freeze refuses it"
        ],
        "source": "architecture.md §7.12 · §13.1 unit 18",
        "link": "architecture.md#712-context-menu-entries"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #127; its run has not started. It starts once #121 and #122 have landed."
      }
    },
    {
      "id": "component-routes",
      "group": "Suggestions, menus and components",
      "name": "Component routes",
      "system": "command-model",
      "where": "`bottools-core`: `command.component`, `command.jda`",
      "unit": {
        "n": 19,
        "slug": "component-routes",
        "title": "Component routes: buttons and select menus routed by id",
        "blockedBy": [
          121,
          122
        ],
        "issue": 128,
        "dates": {
          "created": "2026-12-28",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "A click on a button or a select menu reaches no handler. The id a click carries is input its sender controls, and JDA passes the event on without requiring the id to be on the message.",
        "evidence": [
          "`bottools-core/api/bottools-core.api` — names no `command` package",
          "`research/component-routes.md` F1, F4, F5 — what an id may hold",
          "`research/component-routes.md` F12, F13 — what JDA does not check"
        ],
        "source": "architecture.md §2.3",
        "link": "architecture.md#23-verified-outside-world-facts-the-design-rests-on"
      },
      "options": [
        {
          "id": "typed-route-token",
          "name": "A typed route for each kind of component, whose id is checked against the bot's own message",
          "verdict": "accepted",
          "summary": "Who may click is declared on the route and decided at the click. An unknown id with the library's mark is answered \"expired\". The routes stay behind `@ExperimentalBotToolsApi` until a shipped plugin is built on one.",
          "source": "architecture.md §7.13",
          "link": "architecture.md#713-component-routes"
        },
        {
          "id": "signed-ids",
          "name": "Signed ids",
          "verdict": "declined",
          "why": "A signature needs a secret that outlives restarts and cannot cover the message's id.",
          "wins": "a component that has to act before its message exists",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        },
        {
          "id": "pattern-routes",
          "name": "Routes matched by pattern",
          "verdict": "declined",
          "why": "Two patterns can claim one id.",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        },
        {
          "id": "expired-for-every-id",
          "name": "\"Expired\" for every id that no route knows",
          "verdict": "declined",
          "why": "An answer to an id without the library's mark would take the acknowledgement from the application's own listener for that component.",
          "source": "architecture.md §7.13",
          "link": "architecture.md#713-component-routes"
        },
        {
          "id": "supported-extension-now",
          "name": "`@SupportedExtension` from the day the routes land",
          "verdict": "declined",
          "why": "If no plugin used a route before `1.0.0`, the release would carry a full promise on a seam with no shipped implementation.",
          "source": "architecture.md §15",
          "link": "architecture.md#15-considerations"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A route is a typed token from one factory for each kind of button and select menu JDA offers.",
            "ref": "architecture.md#713-component-routes",
            "excerpt": {
              "ref": "architecture.md#713-component-routes",
              "heading": "7.13 Component routes",
              "paragraph": "Owns. The routing of a click on a button or a select menu: the routes, their ids, the checks of a click, the context of a click and the state a component keeps.",
              "hash": "40b59990857e"
            }
          },
          {
            "text": "A click is routed only when the bot's own message holds that id on an enabled component of that kind.",
            "ref": "architecture.md#713-component-routes",
            "excerpt": {
              "ref": "architecture.md#713-component-routes",
              "heading": "7.13 Component routes",
              "paragraph": "Owns. The routing of a click on a button or a select menu: the routes, their ids, the checks of a click, the context of a click and the state a component keeps.",
              "hash": "40b59990857e"
            }
          },
          {
            "text": "Who may use a component is declared on its route.",
            "ref": "architecture.md#713-component-routes",
            "excerpt": {
              "ref": "architecture.md#713-component-routes",
              "heading": "7.13 Component routes",
              "paragraph": "Owns. The routing of a click on a button or a select menu: the routes, their ids, the checks of a click, the context of a click and the state a component keeps.",
              "hash": "40b59990857e"
            }
          },
          {
            "text": "The routes are behind the Experimental opt-in until a shipped plugin is built on one.",
            "ref": "architecture.md#713-component-routes",
            "excerpt": {
              "ref": "architecture.md#713-component-routes",
              "heading": "7.13 Component routes",
              "paragraph": "Owns. The routing of a click on a button or a select menu: the routes, their ids, the checks of a click, the context of a click and the state a component keeps.",
              "hash": "40b59990857e"
            }
          }
        ],
        "defense": "Additive, and Experimental: the marker keeps the routes out of the ABI dump until a shipped plugin is built on one. The weather plugin's step for an ambiguous place (#14) is asked to be that plugin, and the poker plugin (#18) is the latest.",
        "steps": [],
        "tests": [
          "Deterministic: the table of the id codec",
          "The checks of a click as pure functions",
          "A click driven through the fake context"
        ],
        "leaves": [
          "Stored state (unit 20)",
          "Forms, and the menu action item, which JDA does not offer yet"
        ],
        "risks": [
          "The id of a component is input its sender controls: a click is checked against the bot's own message, and an id holds nothing a person should not see",
          "That a click on an ephemeral message carries the whole message rests on reading Discord's documentation: one call confirms it before `1.0.0`"
        ],
        "source": "architecture.md §7.13 · §13.1 unit 19",
        "link": "architecture.md#713-component-routes"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #128; its run has not started. It starts once #121 and #122 have landed."
      }
    },
    {
      "id": "component-state",
      "group": "Suggestions, menus and components",
      "name": "Stored state of a component",
      "system": "command-model",
      "where": "`bottools-core`: `command.component`",
      "unit": {
        "n": 20,
        "slug": "component-state",
        "title": "Stored state for a component, with an expiry",
        "blockedBy": [
          128
        ],
        "issue": 129,
        "dates": {
          "created": "2026-12-28",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "What does not fit in a component's id has no home. An id holds at most 100 characters that everyone who sees the message can read, and an entry of `PluginKvStore` has no expiry.",
        "evidence": [
          "`research/component-routes.md` F1 — the length of an id",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/PluginKvStore.kt:71` — entries of text under a key, with no end"
        ],
        "source": "architecture.md §7.13",
        "link": "architecture.md#713-component-routes"
      },
      "options": [
        {
          "id": "state-in-the-store",
          "name": "`ComponentState` over `PluginKvStore`: a random id, a required expiry and a one-time claim",
          "verdict": "accepted",
          "summary": "The id of 22 characters rides in the component's id, removing the entry is the claim, and a fixed prefix of the key lets the runtime sweep what has expired.",
          "source": "architecture.md §7.13",
          "link": "architecture.md#713-component-routes"
        },
        {
          "id": "wait-in-memory",
          "name": "A wait for a click in memory",
          "verdict": "declined",
          "why": "A wait is lost at a restart.",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A component's stored state is kept in `PluginKvStore` under a random id, with a required expiry.",
            "ref": "architecture.md#713-component-routes",
            "excerpt": {
              "ref": "architecture.md#713-component-routes",
              "heading": "7.13 Component routes",
              "paragraph": "Owns. The routing of a click on a button or a select menu: the routes, their ids, the checks of a click, the context of a click and the state a component keeps.",
              "hash": "40b59990857e"
            }
          },
          {
            "text": "A one-time action is claimed by removing its entry.",
            "ref": "architecture.md#713-component-routes",
            "excerpt": {
              "ref": "architecture.md#713-component-routes",
              "heading": "7.13 Component routes",
              "paragraph": "Owns. The routing of a click on a button or a select menu: the routes, their ids, the checks of a click, the context of a click and the state a component keeps.",
              "hash": "40b59990857e"
            }
          }
        ],
        "defense": "Additive, and Experimental with the routes. It needs no new store: an entry of `PluginKvStore` survives a restart, its expiry stands in the value, and removing it is the claim of a one-time action.",
        "steps": [],
        "tests": [
          "The random id, the required expiry, the one-time claim and the sweep, over `PluginKvStore`"
        ],
        "leaves": [
          "Running the sweep of what has expired (#7)"
        ],
        "risks": [
          "Expired entries pile up unless they are swept: a fixed prefix of the key lets the runtime find them"
        ],
        "source": "architecture.md §7.13 · §13.1 unit 20",
        "link": "architecture.md#713-component-routes"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #129; its run has not started. It starts once #128 has landed."
      }
    },
    {
      "id": "channel-reservation",
      "group": "Channel reservation",
      "name": "Channel reservation",
      "system": "command-model",
      "where": "`bottools-core`: `command.reservation`",
      "unit": {
        "n": 21,
        "slug": "channel-reservation",
        "title": "Channel reservation: a typed shorthand for one group in one channel",
        "blockedBy": [
          122
        ],
        "issue": 130,
        "dates": {
          "created": "2026-12-28",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "A server cannot give a channel a command of its own. The old library kept each reservation in memory, with a listener for each reserved channel that kept every other command out.",
        "evidence": [
          "`legacy/src/main/kotlin/bottools/commands/ChannelReservingCommand.kt:7` — the reservations, in memory",
          "`legacy/src/main/kotlin/bottools/main/SingleChannelListener.kt:14` — the channel ignored for every other command"
        ],
        "source": "architecture.md §9.3",
        "link": "architecture.md#93-the-old-command-kinds"
      },
      "options": [
        {
          "id": "typed-shorthand",
          "name": "A shorthand of the typed form: other commands first, nothing refused, Experimental",
          "verdict": "accepted",
          "summary": "In a reserved channel, a first word that names no command and no alias is read under the reserved group. Administrators reserve, and one stored entry per channel holds it.",
          "source": "architecture.md §15",
          "link": "architecture.md#15-considerations"
        },
        {
          "id": "exclusive-channel",
          "name": "The shorthand, and every other typed command kept out of the channel",
          "verdict": "declined",
          "why": "It hides `help` and `privacy` there, and Discord's own command permissions already let a server restrict a channel.",
          "source": "architecture.md §15",
          "link": "architecture.md#15-considerations"
        },
        {
          "id": "aliases-instead",
          "name": "Left out, with typed aliases as the short form",
          "verdict": "declined",
          "why": "A server's own choice of what a short word means in each channel would be lost.",
          "source": "architecture.md §15",
          "link": "architecture.md#15-considerations"
        },
        {
          "id": "read-without-trigger",
          "name": "Reading messages in a reserved channel without a trigger",
          "verdict": "declined",
          "why": "It needs a privileged intent granted to the whole application, for something the slash form does.",
          "source": "architecture.md §12",
          "link": "architecture.md#12-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "In a reserved channel, a first word that names no command and no alias is read under the reserved group.",
            "ref": "architecture.md#715-channel-reservation",
            "excerpt": {
              "ref": "architecture.md#715-channel-reservation",
              "heading": "7.15 Channel reservation",
              "paragraph": "Owns. A shorthand of the typed form: in a reserved channel, a first word that names no command and no alias is read under the reserved group, so `@Bot play` means `@Bot music play`.",
              "hash": "f9af43d4823a"
            }
          },
          {
            "text": "Canonical paths and aliases resolve first, and the slash form is unchanged.",
            "ref": "architecture.md#715-channel-reservation",
            "excerpt": {
              "ref": "architecture.md#715-channel-reservation",
              "heading": "7.15 Channel reservation",
              "paragraph": "Owns. A shorthand of the typed form: in a reserved channel, a first word that names no command and no alias is read under the reserved group, so `@Bot play` means `@Bot music play`.",
              "hash": "f9af43d4823a"
            }
          },
          {
            "text": "Channel reservation is Experimental.",
            "ref": "architecture.md#715-channel-reservation",
            "excerpt": {
              "ref": "architecture.md#715-channel-reservation",
              "heading": "7.15 Channel reservation",
              "paragraph": "Owns. A shorthand of the typed form: in a reserved channel, a first word that names no command and no alias is read under the reserved group, so `@Bot play` means `@Bot music play`.",
              "hash": "f9af43d4823a"
            }
          }
        ],
        "defense": "The sound part of the old feature, in one part, one rule of the freeze, one input of the parser and one stored entry for a channel. No planned command asks for it, so it is Experimental, lands last, and nothing depends on it.",
        "steps": [],
        "tests": [
          "The rule against a clash at the freeze",
          "The dispatcher's lookup, a thread's parent channel included"
        ],
        "leaves": [
          "Removing the entry of a deleted channel when the event arrives (#7)",
          "Keeping other commands out of a channel, which Discord's own command permissions do"
        ],
        "risks": [
          "A reservation could hide `help` or `privacy`: canonical paths and aliases resolve first, and a clash of names is a violation at the freeze"
        ],
        "source": "architecture.md §7.15 · §13.1 unit 21",
        "link": "architecture.md#715-channel-reservation"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #130; its run has not started. It starts once #122 has landed."
      }
    }
  ],
  "impact": {
    "basis": "plan",
    "summary": "`bottools-core` gains the command model in twenty-one units, each landing by itself and each only adding, while nothing is published and the version stays `1.0.0-SNAPSHOT`. The configuration keys, the setting keys and the mark of a component's id are fixed before any release. The later phases take up what the design asks of them: #8 is carried out as two units, and #10 publishes parts and an open class in place of a game's whole command group. The earlier designs carry dated notes where this one changes them.",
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
        "effect": "additive",
        "system": "kotlinbottools",
        "summary": "Its public API and its ABI dump grow with each unit; what stands behind `@ExperimentalBotToolsApi` stays out of the dump. A consumer meets JDA's types in five places: a reply's data, an attachment, the kinds of channel an option takes, a `Permission`, and the event behind `native`. No published classpath changes: MockK is on the tests' classpath alone. The fake context joins the test fixtures, which stay unpublished until #17.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "`bottools-http` and `bottools-stats`",
        "kind": "artifact",
        "effect": "additive",
        "system": "kotlinbottools",
        "summary": "Two command bases come to them under their own issues and not with this phase: `OnlineCommand<T>` with the HTTP call surface (#8), and `GameStatsCommand` with the stats framework (#10).",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "Operators of a bot",
        "kind": "operator",
        "effect": "additive",
        "system": "configuration",
        "summary": "Two configuration keys with defaults, `typed.prefix` and `commands.answer-deadline`, each with its row in the README, and the command model's named events, each with its row in `docs/logging-events.md`.",
        "link": "consequences.md#21-this-repository"
      },
      {
        "who": "The build",
        "kind": "system",
        "effect": "behaviour",
        "system": "build-and-ci-skeleton",
        "summary": "MockK 1.14.13 as a test dependency of `bottools-core`, with a JVM flag on that module's test tasks; detekt's `PropertyUsedBeforeDeclaration` for every source of every module; the protected members of every module in its API reference, each with its KDoc; and a test that guards the open classes' blocks of the ABI dump, since the validator records an added member like any other line.",
        "link": "consequences.md#21-this-repository"
      },
      {
        "who": "The issues of this repository",
        "kind": "repository",
        "effect": "additive",
        "system": "kotlinbottools",
        "summary": "#5 gains twenty-one sub-issues, each blocked by the units it depends on, and one new issue is filed for the later permission system. The texts of #7, #8, #10 to #18 and of the entry `ready-for-1-0-0` are brought up to date.",
        "link": "consequences.md#22-github"
      },
      {
        "who": "The earlier designs and the roadmaps",
        "kind": "repository",
        "effect": "additive",
        "system": "kotlinbottools",
        "summary": "Forty-seven dated notes stand in six documents, each under the place it amends; no text is rewritten in place.",
        "link": "consequences.md#23-documents-and-boards"
      },
      {
        "who": "MagicBot",
        "kind": "repository",
        "effect": "none",
        "system": null,
        "summary": "Nothing changes in it with this phase: its design is written on the command model as built.",
        "link": "consequences.md#22-github"
      }
    ],
    "adaptation": [
      {
        "who": "The bot runtime (#7)",
        "need": "required",
        "system": "bot-runtime",
        "summary": "Call one entry for each kind of JDA event with an arrival mark; implement the ports for what is sent outside an event and for who owns the bot; hand each plugin a contribution under its id; build `help` on `HelpRenderer`; keep the registry that refuses two settings under one key; and sweep expired component state and the reservations of deleted channels. It stays blocked by #5 as a whole.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The HTTP call surface (#8)",
        "need": "required",
        "system": "outbound-http",
        "summary": "Carried out as two units. `http-call-surface` waits for nothing of this phase. `online-command` brings `OnlineCommand<T>`, waits for the first and for this phase's `fake-context`, and adds two texts to `CommandMessages`. Its function of two steps is generic in the handler's own context type, so that a step in a server-only leaf can read the server.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The stats framework (#10)",
        "need": "required",
        "system": "stats-framework",
        "summary": "Install no group for a game: publish one ready-made part for each standard subcommand, and the open `GameStatsCommand` built from them. It waits for #8's `online-command`, and its plan says who may run `track` and `news`.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The plugins (#11 to #15)",
        "need": "required",
        "system": "plugins",
        "summary": "Write their commands on the open classes, which is what proves the classes before `1.0.0`. The weather command is one of the shipped commands that prove `OnlineCommand<T>`, with `profile` and `lastmatch` of #10, and either is enough. Its choice between several places is asked to be a select on a component route, which would prove the routes.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The entry that settles the tiers (#97)",
        "need": "required",
        "system": "kotlinbottools",
        "summary": "Close the member sets of the open classes, of `OnlineCommand<T>` and of `GameStatsCommand`; take the component routes out of the Experimental tier if a shipped plugin is built on one; and mark Experimental each base that no command is written on by then, and `GameStatsCommand` wherever it marks `OnlineCommand<T>`.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "MagicBot",
        "need": "required",
        "system": null,
        "summary": "Declare its game's top-level command, on `GameStatsCommand` or on the framework's parts, with the old spellings as typed aliases; name itself with a `PluginId`; work in ids; and opt in to an Experimental interface where its command takes `OnlineSupport`. It cannot use the fake context until #17.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      }
    ],
    "api": [
      {
        "surface": "The option keys and their factories, `Suggestion`, `ArgumentError`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "command-model",
        "summary": "One factory for each of Discord's option types, and `textOption` over a core `TextParser`; a person, a role and a channel yield core's ids. The text, whole-number and number factories take a source of suggestions. A consumer's own type comes in through `TextParser`.",
        "link": "architecture.md#71-options"
      },
      {
        "surface": "`commandTree`, `CommandTreeBuilder`, `CommandTree`, `CommandDefinitionFailure`, `CommandViolation`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "command-model",
        "summary": "The one way to open a definition, and what its freeze returns: an immutable tree, or every violation found at once. A violation names its plugin and, where it belongs to one, its command. A description and the name of a choice are kept without the whitespace around them.",
        "link": "architecture.md#72-definitions"
      },
      {
        "surface": "`CommandPath`, `Invocation`, `InvocationLocation`, `Acknowledgement`, `MenuTarget`, `Visibility`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "command-model",
        "summary": "The closed vocabulary of an invocation: the words that name the command, how it came, where from, how it is acknowledged, what a menu was opened on and who sees a reply.",
        "link": "architecture.md#10-extension-and-stability"
      },
      {
        "surface": "`CommandPart`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "stable-core",
        "system": "command-model",
        "summary": "A ready-made part of a command, added with `add(part)` in either style. A `fun interface` with one function for good, so a lambda is a part.",
        "link": "architecture.md#72-definitions"
      },
      {
        "surface": "`Command`, `GroupCommand`, `LeafCommand`, `GuildLeafCommand`, `UserMenuCommand`, `MessageMenuCommand`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "stable-core",
        "system": "command-model",
        "summary": "The open classes a command is written on, with at most one abstract member each and a set of members that closes at `1.0.0`. `Command`, the root, is extended by the library's own bases alone.",
        "link": "architecture.md#73-the-open-command-classes"
      },
      {
        "surface": "`PropertyCommand<T>`, `PersonalPropertyCommand<T>`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "stable-core",
        "system": "command-model",
        "summary": "The commands of a server's setting and of a person's own, created as they are or extended, over a name and a setting or over the variable that holds one. Their set of members closes at `1.0.0`.",
        "link": "architecture.md#714-commands-for-a-setting"
      },
      {
        "surface": "`FunctionCommand`, and the verbs `get`, `set`, `clear`, `enable` and `disable`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "command-model",
        "summary": "The command made from one function, and the five ready-made parts of a setting, which act on the setting they are given.",
        "link": "architecture.md#714-commands-for-a-setting"
      },
      {
        "surface": "`Access`, the supplied checks, the cooldown and a plugin's switch",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "command-model",
        "summary": "What a definition says about who may run it: everyone, Manage Server or Administrator, with a lock; and the conditions besides access. The switch is a `Setting<Boolean>` under `plugin.<id>.enabled`.",
        "link": "architecture.md#75-access"
      },
      {
        "surface": "`Precondition`, `Denial`",
        "change": "added",
        "tier": "supported-extension",
        "extendTier": "supported-extension",
        "system": "command-model",
        "summary": "A plugin's own check, with no side effect, and the refusal it answers with.",
        "link": "architecture.md#76-checks-and-messages"
      },
      {
        "surface": "`CommandMessages`",
        "change": "added",
        "tier": "supported-extension",
        "extendTier": "supported-extension",
        "system": "command-model",
        "summary": "The wording of every refusal, failure, note and help page, with an English default. New members arrive only with default bodies; #8 adds two for a source that fails.",
        "link": "architecture.md#76-checks-and-messages"
      },
      {
        "surface": "`PrefixPolicy`, `IncomingMessage`, `TypedTrigger`",
        "change": "added",
        "tier": "supported-extension",
        "extendTier": "supported-extension",
        "system": "command-model",
        "summary": "What starts a typed command, with three supplied modes: the mention, the bare prefix in direct messages, and the bare prefix in servers.",
        "link": "architecture.md#77-typed-invocation"
      },
      {
        "surface": "`CommandContext`, `GuildCommandContext`, `CheckContext`, `SuggestionContext`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "experimental",
        "system": "command-model",
        "summary": "What a handler, a check and a source of suggestions are given. Members are added in feature releases, so implementing one needs the opt-in `@ExperimentalForInheritanceBotToolsApi`.",
        "link": "architecture.md#78-the-context-and-its-replies"
      },
      {
        "surface": "`CommandContext.native`",
        "change": "added",
        "tier": "experimental",
        "extendTier": "closed",
        "system": "command-model",
        "summary": "The one accessor of JDA's event behind an invocation. A minor release of JDA can break it, and its type differs between the slash and the typed form.",
        "link": "architecture.md#78-the-context-and-its-replies"
      },
      {
        "surface": "`ReplyFailure` and its kinds",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "stable-core",
        "system": "command-model",
        "summary": "What a reply returns when Discord refuses it, each kind with one behaviour of the context.",
        "link": "architecture.md#78-the-context-and-its-replies"
      },
      {
        "surface": "`HelpRenderer`, `HelpPage`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "command-model",
        "summary": "Help as a pure function of the tree and of who is looking. How a page is shown is `CommandMessages`'.",
        "link": "architecture.md#711-help"
      },
      {
        "surface": "`AccessGrants`, `AccessRequest`",
        "change": "added",
        "tier": "experimental",
        "extendTier": "experimental",
        "system": "command-model",
        "summary": "The one replaceable part of the access decision, which can only add access. Behind `@ExperimentalBotToolsApi` until the permission system is built against it.",
        "link": "architecture.md#75-access"
      },
      {
        "surface": "The route factories, `ComponentRoute`, `Audience`, `ComponentContext`, `ComponentState`",
        "change": "added",
        "tier": "experimental",
        "extendTier": "closed",
        "system": "command-model",
        "summary": "Buttons and select menus routed by id, and the state a component keeps. A Supported Extension by purpose, behind `@ExperimentalBotToolsApi` until a shipped plugin is built on a route.",
        "link": "architecture.md#713-component-routes"
      },
      {
        "surface": "`channelReservation()`",
        "change": "added",
        "tier": "experimental",
        "extendTier": "closed",
        "system": "command-model",
        "summary": "The part that lets a server give a channel a typed shorthand for one group, behind `@ExperimentalBotToolsApi`: no planned command asks for it.",
        "link": "architecture.md#715-channel-reservation"
      },
      {
        "surface": "`PersonalSetting<T>` and its typed access",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "settings",
        "summary": "A typed key for a person's own value, in one server or everywhere, with `read`, `write`, `readFormatted`, `writeParsed` and `clear` over `PluginKvStore`.",
        "link": "architecture.md#718-additions-to-the-rest-of-core"
      },
      {
        "surface": "`BotConfig.typedPrefix`, `BotConfig.answerDeadline`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "configuration",
        "summary": "Two fields with defaults, `!` and 2 seconds, under the keys `typed.prefix` and `commands.answer-deadline`.",
        "link": "architecture.md#718-additions-to-the-rest-of-core"
      },
      {
        "surface": "The command model's names in `CoreEvents`",
        "change": "added",
        "tier": "experimental",
        "extendTier": "closed",
        "system": "logging-events",
        "summary": "The named events of the dispatcher, the replies, suggestions and routes, none of which carries what a person typed or an option's value.",
        "link": "architecture.md#718-additions-to-the-rest-of-core"
      },
      {
        "surface": "`CommandScope`, `GroupScope`, `ContributionScope`, `LeafScope`, `NodeSettings`, `LeafSettings`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "experimental",
        "system": "command-model",
        "summary": "The blocks a definition is written in, under the marker `BotToolsDsl`, and what a node states: `NodeSettings` for every node, and `LeafSettings` for a leaf, with its acknowledgement. They grow by members, so implementing one needs the opt-in `@ExperimentalForInheritanceBotToolsApi`.",
        "link": "architecture.md#72-definitions"
      }
    ],
    "conversion": [],
    "units": [
      {
        "unit": "command-options",
        "basis": "as-built",
        "summary": "`bottools-core` gains, at Stable Core, the package `com.spartanlabs.bottools.command.option`: typed option keys whose type says whether a value is always there, ten named factories, choices, a person or a role as one type, and the sealed `ArgumentError`, with one internal reading of a value for the slash form and for typed text. The ABI dump grows from 766 to 886 lines and none of its earlier lines changes. Nothing takes an option until `command-definition` (#111), which waited for this unit alone, and the units after it. No other module, build file or dependency changes, and nothing is published.",
        "release": {
          "bump": "none",
          "version": "1.0.0-SNAPSHOT",
          "unreleased": true,
          "note": "`bottools-core` has never been released: the options reach consumers with its first release, and this unit publishes nothing"
        },
        "source": "110-command-options/consequences.md §1 to §6",
        "link": "110-command-options/consequences.md#1-published-artifacts",
        "changes": [
          {
            "what": "The build job runs 91 new cases, not 87.",
            "why": "Four cases were added to close gaps that Quality Review 1 found in the tests.",
            "when": "#110 landing",
            "ref": "110-command-options/final-implementation.md#more-test-cases-than-the-plan-lists"
          },
          {
            "what": "The phase's consequences count the kinds of channel among the places where a consumer meets JDA's types, and #64's consequences carry a dated note on `mapFailure`.",
            "why": "The plan named dated notes in the two designs alone.",
            "when": "#110 landing",
            "ref": "110-command-options/consequences.md#23-documents-and-boards"
          }
        ]
      },
      {
        "unit": "command-definition",
        "basis": "as-built",
        "summary": "`bottools-core` gains, at Stable Core, the package `com.spartanlabs.bottools.command` with its `access`, `context` and `definition`, and the marker `BotToolsDsl`: the words of an invocation, `Access`, the two contexts a handler receives, the builder's scopes with ready-made parts, and one freeze that gives an immutable `CommandTree` or every problem found. The ABI dump grows from 886 to 1099 lines and no line changes. `command-classes` (#112) and `command-access` (#114), which waited for this unit alone, can start. Nothing runs a command until `command-dispatcher` (#120). No other module, build file or dependency changes, and nothing is published.",
        "release": {
          "bump": "none",
          "version": "1.0.0-SNAPSHOT",
          "unreleased": true,
          "note": "`bottools-core` has never been released: the definitions reach consumers with its first release, and this unit publishes nothing"
        },
        "source": "111-command-definition/consequences.md §1 to §6",
        "link": "111-command-definition/consequences.md#1-published-artifacts",
        "changes": [
          {
            "what": "The build job runs 117 new cases, not 100.",
            "why": "Seventeen cases were added to close the gaps that Quality Review 1 found in the tests.",
            "when": "#111 landing",
            "ref": "111-command-definition/final-implementation.md#the-tests-go-beyond-the-plans-list"
          },
          {
            "what": "One failure does not always list everything that is wrong with a definition.",
            "why": "What stands in a group at the third level, or in a part that nests others too deep, is checked only once the depth is right.",
            "when": "#111 landing",
            "ref": "111-command-definition/consequences.md#5-known-gaps"
          },
          {
            "what": "The issue on per-server command permissions (#131) is among those that build on this change: it takes `CommandPath` and `Access`.",
            "why": "The planned consequences did not name it.",
            "when": "#111 landing",
            "ref": "111-command-definition/consequences.md#4-sibling-units-and-neighbouring-issues"
          }
        ]
      },
      {
        "unit": "command-classes",
        "basis": "as-built",
        "summary": "`bottools-core` gains, at Stable Core, five classes in `com.spartanlabs.bottools.command.definition`: the root `Command`, the open bases `GroupCommand`, `LeafCommand` and `GuildLeafCommand`, and `FunctionCommand`. They write the same description as the builder's blocks. The ABI dump grows from 1099 to 1129 lines and no line changes. Every module is held to detekt's rule on the order of declarations, and its API reference shows protected members too. `command-registration` (#113), which waited for this unit alone, can start. Nothing runs a command until `command-dispatcher` (#120), and nothing is published.",
        "release": {
          "bump": "none",
          "version": "1.0.0-SNAPSHOT",
          "unreleased": true,
          "note": "`bottools-core` has never been released: the classes reach consumers with its first release, and this unit publishes nothing"
        },
        "source": "112-command-classes/consequences.md §1 to §6",
        "link": "112-command-classes/consequences.md#1-published-artifacts",
        "changes": [
          {
            "what": "The fake context (#122) also runs the leaves of `CommandClassesLinkageTest`, the first handlers of another module to run.",
            "why": "A leaf gives its handler to core alone, and the harness of #122 is the first that a test of another module can run a command with.",
            "when": "#112 landing",
            "ref": "112-command-classes/consequences.md#4-sibling-units-and-neighbouring-issues"
          },
          {
            "what": "The phase design carries a dated note too, on how far the detekt rule on the order of declarations reaches.",
            "why": "The design has the rule for the library's own commands. detekt cannot tell a command from another class, so it holds for every source.",
            "when": "#112 landing",
            "ref": "112-command-classes/consequences.md#23-documents-and-boards"
          },
          {
            "what": "`bottools-core` gains 36 test cases, not 31.",
            "why": "Five cases were added to close the gaps that Quality Review 1 found in the tests.",
            "when": "#112 landing",
            "ref": "112-command-classes/final-implementation.md#the-tests-go-beyond-the-list-the-work-began-with"
          },
          {
            "what": "A definition that is refused closes the commands it read, but for one that a fault of depth cut off.",
            "why": "The planned consequences did not say it. Another definition can still mount those commands.",
            "when": "#112 landing",
            "ref": "112-command-classes/consequences.md#5-known-gaps"
          },
          {
            "what": "The build framework has an issue for the setting that the Dokka block of `build-logic` stands in for.",
            "why": "The planned consequences named the follow-up before it was filed.",
            "when": "#112 landing",
            "ref": "112-command-classes/consequences.md#6-follow-ups"
          }
        ]
      },
      {
        "unit": "command-registration",
        "basis": "as-built",
        "summary": "`bottools-core` holds a definition to Discord's rules in the one pass of the freeze, and an internal function turns a tree into the data that registers its commands, with who sees each and where. A definition that Discord would refuse is refused with every problem at once, and a description and the name of a choice are kept without the whitespace around them. No public signature changes, and the ABI dump stays at 1129 lines. `typed-paths` (#116), which waited for this unit alone, can start. `context-menus` (#127) has to change the rule on repeated names and the path table together. Nothing is sent to Discord until the bot runtime (#7), and nothing is published.",
        "release": {
          "bump": "none",
          "version": "1.0.0-SNAPSHOT",
          "unreleased": true,
          "note": "`bottools-core` has never been released: the stricter definitions reach consumers with its first release, and this unit publishes nothing"
        },
        "source": "113-command-registration/consequences.md §1 to §6",
        "link": "113-command-registration/consequences.md#1-published-artifacts",
        "changes": [
          {
            "what": "What is left out around a description and around the name of a choice is whitespace of every kind: tabs, line breaks and no-break spaces too. The planned consequences said \"spaces\".",
            "why": "The trim behaves so. The documentation in the code, the changelog and the consequences now name it as it is.",
            "when": "#113 landing",
            "ref": "113-command-registration/final-implementation.md#the-kdoc-says-more"
          },
          {
            "what": "The API reference of `CommandTreeBuilder.build` states each bound that a definition is held to, more than the plan's text gave.",
            "why": "A consumer reads it without the plan, and finds there every bound that a refused definition can have broken.",
            "when": "#113 landing",
            "ref": "113-command-registration/final-implementation.md#the-kdoc-says-more"
          },
          {
            "what": "Whoever moves JDA also moves the limits that the KDoc of `CommandTreeBuilder.build` states.",
            "why": "The rules take most of their limits from JDA's constants, and the KDoc states the same numbers in words.",
            "when": "#113 landing",
            "ref": "113-command-registration/consequences.md#6-follow-ups"
          },
          {
            "what": "`bottools-core` gains 57 test cases, not 56.",
            "why": "One case was added in answer to Quality Review 1. It holds the limit of 8,000 characters for the choices that a parser reads and for those of a number option.",
            "when": "#113 landing",
            "ref": "113-command-registration/final-implementation.md#the-tests-hold-more-than-the-plan-lists"
          }
        ]
      },
      {
        "unit": "command-access",
        "basis": "plan",
        "summary": "`bottools-core` gains one internal decision of who may run a command and who may act on another person's value. In public it gains `Denial` with four kinds, and `AccessGrants` with `AccessRequest`, Experimental, the one question an application can replace, which can only add access. The ABI dump grows from 1129 to 1153 lines and no line changes. `command-checks` (#115) and `command-context` (#119), which this unit alone still blocks, can start once it lands. The permission system (#131) has to look at whose value a request names. Nothing asks the decision until `command-dispatcher` (#120), and nothing is published.",
        "release": {
          "bump": "none",
          "version": "1.0.0-SNAPSHOT",
          "unreleased": true,
          "note": "`bottools-core` has never been released: the refusal and the question to the grants reach consumers with its first release, and this unit publishes nothing"
        },
        "source": "114-command-access/consequences.md §1 to §6",
        "link": "114-command-access/consequences.md#1-published-artifacts"
      }
    ],
    "changes": [
      {
        "unit": "command-options",
        "when": "#110 landing",
        "entry": "downstream.0",
        "system": "command-model",
        "what": "A consumer meets JDA's types in five places, not four: the kinds of channel an option takes, `ChannelType`, are the fifth.",
        "why": "The design's list of where JDA is visible left them out. It carries a dated note of 2026-12-29 on it.",
        "ref": "architecture.md#51-packages"
      },
      {
        "unit": "command-definition",
        "when": "#111 landing",
        "entry": "api.21",
        "system": "command-model",
        "what": "A node's settings are two types, not one: `NodeSettings` for every node, and `LeafSettings` for a leaf.",
        "why": "A leaf alone has an acknowledgement, so a group cannot state one. The design carries dated notes of 2026-12-29 on it.",
        "ref": "architecture.md#72-definitions"
      },
      {
        "unit": "command-definition",
        "when": "#111 landing",
        "entry": "api.21",
        "system": "command-model",
        "what": "The scopes and the settings can be implemented by a consumer who opts in; they were listed here as closed.",
        "why": "They were built as interfaces to which later units add members, so the opt-in guards them. The design left it open whether they would be final or guarded.",
        "ref": "111-command-definition/plan.md#510-tiers-and-linkage"
      },
      {
        "unit": "command-definition",
        "when": "#111 landing",
        "entry": "api.1",
        "system": "command-model",
        "what": "A violation names a command only where the fault belongs to one.",
        "why": "Parts nested too deep at the top of a contribution belong to no command. The design carries a dated note of 2026-12-29 on it.",
        "ref": "architecture.md#72-definitions"
      },
      {
        "unit": "command-definition",
        "when": "#111 landing",
        "entry": "api.2",
        "system": "command-model",
        "what": "`CommandPath`, the words that name a command, belongs to the public vocabulary too.",
        "why": "The design counts it in the shared vocabulary, and its table of the public surface leaves it out.",
        "ref": "111-command-definition/plan.md#52-the-shared-vocabulary"
      },
      {
        "unit": "command-definition",
        "when": "#111 landing",
        "entry": "adaptation.1",
        "system": "outbound-http",
        "what": "The online command's function of two steps has to keep the context type of the handler it is called in.",
        "why": "The contexts carry the builder's marker, so a step on the plain `CommandContext` cannot read the server in a server-only leaf.",
        "ref": "111-command-definition/consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "unit": "command-classes",
        "when": "#112 landing",
        "entry": "downstream.3",
        "system": "build-and-ci-skeleton",
        "what": "detekt's rule on the order of declarations holds for every source of every module, not for the library's own commands alone.",
        "why": "detekt cannot tell a command from another class. The design carries a dated note of 2026-12-30 on it.",
        "ref": "architecture.md#73-the-open-command-classes"
      },
      {
        "unit": "command-classes",
        "when": "#112 landing",
        "entry": "downstream.3",
        "system": "build-and-ci-skeleton",
        "what": "Every module's API reference shows its protected members, and each of them needs its KDoc.",
        "why": "An open class is used through `add`, `settings` and `handle`, which are protected, so its page would leave them out. The design did not name it.",
        "ref": "112-command-classes/plan.md#510-the-api-reference"
      },
      {
        "unit": "command-registration",
        "when": "#113 landing",
        "entry": "api.1",
        "system": "command-model",
        "what": "A description and the name of a choice are kept without the whitespace around them, and Discord's lengths hold for what is left.",
        "why": "The design gives the lengths and says nothing of whitespace around a text. It carries a dated note of 2026-12-31 on it.",
        "ref": "architecture.md#74-registration"
      }
    ],
    "source": "consequences.md",
    "link": "consequences.md#1-published-artifacts"
  },
  "tests": null,
  "roadmap": {
    "issue": 1,
    "title": "BotTools consolidation & MagicBot (tracking)",
    "asOf": "2026-12-28",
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
        "state": "OPEN",
        "ref": "../roadmap.md#phase-3--command-model",
        "section": "Phase 3 — Command model"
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
  "followUps": [
    {
      "issue": 131,
      "note": "the permission system, which waits for the dispatcher (#120): a server's administrators loosen a command for their own server by mapping a role or a Discord permission to it; it answers the question `AccessGrants` leaves open"
    },
    {
      "issue": 6,
      "note": "or the WebTools adapter (#9): the event-capture helper moves to core's test fixtures with the first module outside core that asserts an event"
    },
    {
      "issue": 7,
      "note": "the move to JDA 6.8.0 or later, which the adapters' test through real JDA objects checks; and who may run `help` and `privacy`"
    },
    {
      "issue": 10,
      "note": "who may run `track` and `news`, which no document says"
    },
    {
      "issue": 11,
      "note": "the first to show whether handlers need a member of the context that yields an option's JDA entity"
    },
    {
      "issue": 13,
      "note": "whether the administration plugin offers a `clear`"
    },
    {
      "issue": 14,
      "note": "where the commands of the weather plugin's `units` setting stand, for a server and for a person"
    },
    {
      "issue": 17,
      "note": "settles the fake context's public face when it publishes the fixtures"
    },
    {
      "issue": 97,
      "note": "closes the open classes' member sets and settles what leaves the Experimental tier"
    },
    {
      "name": "Three calls against Discord, made by hand",
      "note": "a private follow-up after a public deferral, a click on an ephemeral message, and a bot token's read of command permissions: in the unit that builds the rule where a test application exists, else at the live check before `1.0.0`"
    },
    {
      "name": "MockK's three rules",
      "note": "dropped by the first unit that moves MockK to a release that carries the fixes"
    }
  ],
  "documents": [
    {
      "label": "Issue #5",
      "path": "https://github.com/SpartanLaboratories/KotlinBottools/issues/5",
      "note": "the scope, what it depends on and when it is done"
    },
    {
      "label": "Systems design",
      "path": "architecture.md",
      "note": "the seventeen systems (§7), who uses what (§5.2), the alternatives declined (§12), the 21 units in landing order (§13) and the considerations with the form chosen for each (§15)"
    },
    {
      "label": "Consequences",
      "path": "consequences.md",
      "note": "published artifacts, blast radius, adoption, what the later issues take up, known gaps and follow-ups"
    },
    {
      "label": "The parent design",
      "path": "../architecture.md#71-command-model",
      "note": "the command model as #1's design has it: what it owns and must not own, its main types, its interactions and its failure model"
    },
    {
      "label": "What becomes of the earlier commands",
      "path": "../architecture.md#101-command-model",
      "note": "each part of the two earlier code bases, with its verdict and its new home"
    },
    {
      "label": "The roadmap",
      "path": "../roadmap.md#phase-3--command-model",
      "note": "Phase 3, with its checks"
    },
    {
      "label": "What the core foundation gives it",
      "path": "../4-phase-2-core-foundation/architecture.md#132-what-the-later-phases-need",
      "note": "the types and ports of Phase 2 this phase builds on"
    },
    {
      "label": "Findings: command frameworks",
      "path": "../research/command-framework-prior-art.md",
      "note": "#1's research on one command with a slash form and a typed form"
    },
    {
      "label": "Research",
      "path": "research/README.md",
      "note": "the nine questions of this phase and what is settled before the design; the check of 156 claims at their sources; and the summary, with what the evidence changes in the earlier designs, where the findings differ and what stays uncertain"
    },
    {
      "label": "Findings: two ways to define a command",
      "path": "research/two-definition-styles.md",
      "note": "five projects with two styles write both to one model; a ready-made part is shared, copied or made anew for each parent; a name declared twice is refused in some projects and lost without notice in others"
    },
    {
      "label": "Findings: open command classes in Kotlin",
      "path": "research/open-command-classes-in-kotlin.md",
      "note": "five forms in which a subclass can state its definition, four spellings for adding a ready-made part (`this + clear`, `this += clear`, `+clear`, `add(clear)`), and which later additions to a base class break its subclasses"
    },
    {
      "label": "Findings: suggestions while typing",
      "path": "research/suggestions-while-typing.md",
      "note": "only text, whole-number and number options can offer them; an answer is due within 3 seconds and cannot be deferred; none of the six frameworks read runs the command's own checks first"
    },
    {
      "label": "Findings: who may run a command",
      "path": "research/command-access.md",
      "note": "a server can change a command's permissions in Discord's own settings and a typed message passes them by, so the bot has to check for itself; how other bots and frameworks do it; a bot token cannot change a server's command permissions"
    },
    {
      "label": "Findings: acknowledging on a deadline",
      "path": "research/acknowledgement-on-a-deadline.md",
      "note": "five frameworks defer after 1.5 to 2 seconds; no source says when Discord's 3 seconds start; JDA's own mark of an acknowledgement stays set when the request fails"
    },
    {
      "label": "Findings: routes of components",
      "path": "research/component-routes.md",
      "note": "Discord documents no check that the `custom_id` of a click belongs to its message; how an id can be built within 100 characters, where its state can live, and who may use a component. Its list of the kinds of component is no longer current: Discord has added two menu kinds, which JDA 6.7.0 and 6.8.0 do not offer"
    },
    {
      "label": "Findings: reserving a channel",
      "path": "research/channel-reservation.md",
      "note": "without the `MESSAGE_CONTENT` intent a reservation can only shorten the typed form; a bot can neither shorten a slash command in one channel nor make a channel exclusive; none of the seven projects read takes a command's path from the channel"
    },
    {
      "label": "Findings: tests without Discord",
      "path": "research/testing-without-discord.md",
      "note": "JDA writes a command's JSON in no fixed key order; MockK 1.14.13, the newest release, still fails on some suspend functions that return `Result`; how to prove that invocations at the same time do not interfere"
    },
    {
      "label": "Findings: the old command kinds",
      "path": "research/old-archetypes-and-blast-radius.md",
      "note": "what each of the eleven old files gave the classes that extended it, the four jobs nothing built or designed does yet, and each place in the documents that the command model changes"
    }
  ],
  "notes": {
    "corrections": [
      {
        "what": "Brought up to the design as it stands since its last two changes: the Command definitions Row's risk says that the scope carries the builder's marker and not `CommandPart`; the consequences name `profile` and `lastmatch` of #10 beside the weather command as proof of `OnlineCommand<T>`, say that `GameStatsCommand` is marked Experimental wherever `OnlineCommand<T>` is, and that MagicBot opts in where its command takes `OnlineSupport`.",
        "when": "2026-12-28"
      },
      {
        "what": "The follow-up on the permission system said it was not filed yet. It is #131, filed on 2026-12-28 and blocked by #120.",
        "when": "2026-12-29"
      },
      {
        "what": "The place of `command-access` (#114) was given as `command.access` alone. It names `command.check` too, where the decision and the refusals stand as built.",
        "when": "2026-12-31"
      }
    ]
  },
  "links": {
    "workBoard": "../../index.html",
    "repoBoard": "../../../dashboards/index.html",
    "boards": {
      "command-model": "../../../dashboards/command-model/index.html",
      "settings": "../../../dashboards/settings/index.html",
      "kotlinbottools": "../../../dashboards/index.html",
      "configuration": "../../../dashboards/configuration/index.html",
      "logging-events": "../../../dashboards/logging-events/index.html"
    }
  },
  "issueBoards": {
    "64": "../4-phase-2-core-foundation/64-failure-foundations/dashboard.html"
  }
}
);
