# One GitHub Project over several repositories

## Question

What can a GitHub Project show and keep current by itself for issues of several repositories, which parts can be set
through the API, and which need a person? An answer has to respect:

- one issue can stand in two roadmaps, with a place of its own in each;
- a closed issue shows as done without anyone setting it;
- a milestone belongs to one repository;
- what blocks an issue is recorded as a link between issues and is visible in the Project.

Everything below was read on 2026-12-26.

## Bottom line

- **Give the roadmap a Project of its own.** An issue is in a Project at most once, with one value per field there.
  Values belong to the item, so the three issues shared with the build framework's roadmap get their own place in each.
- **A new Project already moves closed issues to `Done`.** It is off in the two existing roadmap Projects because their
  `Status` options were written with new option ids, which evidently switched off every workflow that uses `Status`.
  Change the options by passing the ids of the existing `Todo`, `In Progress` and `Done`.
- **No web step is required, if the workflows survive that change** (the API shows it at once). If `Item closed` is
  off, switching it on is the one step. `Item reopened` is worth one optional web step.
- **The API can create grouped views** (REST, `group_by`), but cannot switch any workflow on or off.
- **Nothing sets `Status` to `Blocked`.** A *blocked by* link shows by itself as an icon and through the `is:blocked`
  filter, and clears when the blocker closes. Use a filtered view and drop the hand-set option.
- **Do not group by Milestone.** Milestones with one title in two repositories merge into one group.

## Findings

Tiers: **established** is GitHub's schema or documentation; **observed** is what live Projects show;
**one source** is a single report.

### What the API, GitHub itself and a person each do

| What | Through the API | By itself | A person, in the web interface |
| --- | --- | --- | --- |
| Create the Project | `createProjectV2` (owner, title) | private; one table view; `Status`; six workflows on | |
| `Status` options, new fields | `updateProjectV2Field`, `createProjectV2Field` | `Todo`, `In Progress`, `Done` | |
| Create a view: layout, filter, columns shown | GraphQL or REST | | |
| Create a view grouped or sorted | REST only | | |
| Regroup an existing view | no; create a new one and delete the old | | yes |
| Read whether a workflow is on | `ProjectV2.workflows { name enabled }` | | |
| Switch a workflow on or off, set its target | no; `deleteProjectV2Workflow` only removes one | | yes |
| Closed item to `Done` | | `Item closed` | only if it is off |
| Reopened item out of `Done` | | no | switch on `Item reopened` |
| Add an issue of any repository | `addProjectV2ItemById` | | |
| Add new issues of a repository | no | | `Auto-add to project` |
| Add new sub-issues of items | | `Auto-add sub-issues to project` | |
| Set an item's `Status`, `Initiative`, `Phase` | `updateProjectV2ItemFieldValue` | | |
| Show that an issue is blocked | `addBlockedBy` records the link | icon and `is:blocked` | |
| `Status` = `Blocked` | by hand through the API | never | or here |
| Sync `Status` with issue statuses | no | off | switch it on |
| Copy a set-up Project | `copyProjectV2` | | |

### 1. A new Project, and what replacing the `Status` options does

- **Established.** The documentation says a new project has two workflows on: closed items and merged pull requests go
  to `Done`
  ([built-in automations](https://github.com/github/docs/blob/4810584fb4/content/issues/planning-and-tracking-with-projects/automating-your-project/using-the-built-in-automations.md),
  2026-12-23).
- **Observed.** New Projects have six on: `Item closed`, `Pull request merged`, `Item added to project`,
  `Pull request linked to issue`, `Auto-close issue` and `Auto-add sub-issues to project`. A Project of the organization
  created 2026-09-06, with untouched options, has all six; so did a test reported in
  [mtdowling/avoozl#1452](https://github.com/mtdowling/avoozl/pull/1452) (2026-12-05).
- **Observed, cause inferred.** In both roadmap Projects the `Status` field was updated 1 to 2 seconds after creation
  and every option has a new id. The five workflows that use `Status` carry an update time of the same second and are
  off. `Auto-add sub-issues to project`, which uses none, is on. Equal names (`Todo`, `Done`) did not keep them on.
- **Established.** An option's `id` can be passed to `updateProjectV2Field` to keep its identity; an empty list is
  ignored and a given list replaces all options
  ([schema](https://github.com/github/docs/blob/4810584fb4/src/graphql/data/fpt/schema.docs.graphql)).
- A new Project also carries the built-in fields `Title`, `Assignees`, `Labels`, `Linked pull requests`, `Milestone`,
  `Repository`, `Reviewers`, `Parent issue`, `Sub-issues progress`, `Created`, `Updated` and `Closed` (observed).

### 2. Workflows, views and copying

- **Established.** The only workflow mutation is `deleteProjectV2Workflow`; the REST API has no workflow endpoint
  ([REST description](https://github.com/github/rest-api-description/blob/969698b2f8/descriptions/api.github.com/api.github.com.json)).
  A workflow reads as name, number, `enabled` and times; its trigger and target cannot be read.
- **Established.** GraphQL has `createProjectV2View`, `updateProjectV2View` and `deleteProjectV2View`. Their only
  configuration is the visible fields, beside name, layout and filter.
- **Established.** `POST /orgs/{org}/projectsV2/{project_number}/views` also takes `group_by`, `vertical_group_by` and
  `sort_by` (same REST description). REST has no call that changes or deletes a view.
- **Established.** A copy holds views, custom fields and configured workflows except auto-add ones, and no items,
  collaborators or repository links
  ([copying](https://github.com/github/docs/blob/4810584fb4/content/issues/planning-and-tracking-with-projects/creating-projects/copying-an-existing-project.md)).
- **One source, twice.** `copyProjectV2` keeps each workflow on or off as in the source, and grouping and sorting of
  views ([avoozl#1452](https://github.com/mtdowling/avoozl/pull/1452),
  [boardkit#118](https://github.com/deucalion-x/boardkit/issues/118), 2026-11-11). Copying therefore saves web steps
  only from a source already set up by hand. The two roadmap Projects would pass on their switched-off workflows.

### 3. Auto-add

- **Established.** `Auto-add to project` watches one repository per workflow, takes only items created or updated after
  it is switched on, and GitHub Free, the organization's plan, allows one such workflow (Pro and Team 5, Enterprise 20)
  ([adding items automatically](https://github.com/github/docs/blob/4810584fb4/content/issues/planning-and-tracking-with-projects/automating-your-project/adding-items-automatically.md)).
  It cannot cover four repositories, and a roadmap of chosen units does not want a repository's every issue.
- **One source (GitHub staff).** `Auto-add sub-issues to project`, when switched on, imports the sub-issues of the
  parents already there, and from then on adds newly linked ones
  ([reply, 2025-01-08](https://github.com/orgs/community/discussions/139932#discussioncomment-11779978)). Since it is on
  from the start in a new, empty Project, whether it brings the existing sub-issues of a unit added later is open.
- Nothing adds a new unit, that is a new *blocked by* link of the roadmap issue. It is one `addProjectV2ItemById`.

### 4. One issue in several Projects

- **Established.** Adding an item that is already in a Project returns the existing item
  ([API guide](https://github.com/github/docs/blob/4810584fb4/content/issues/planning-and-tracking-with-projects/automating-your-project/using-the-api-to-manage-projects.md)).
  Field values are read from the item (`ProjectV2Item.fieldValues`), not from the issue.
- **Observed.** SpartanLaboratories/.github#36 is in both roadmap Projects with a different `Phase` in each.
- **Established.** *Issue fields* (the organization has `Priority`, `Effort` and two dates) are different: they sit on
  the issue and show the same value in every Project
  ([issue fields](https://github.com/github/docs/blob/4810584fb4/content/issues/planning-and-tracking-with-projects/understanding-fields/about-issue-fields.md)).
  `Initiative` and `Phase` must therefore be Project fields.

### 5. Dependencies and `Status`

- **Established.** Blocked issues carry a `Blocked` icon on project boards
  ([dependencies](https://github.com/github/docs/blob/4810584fb4/content/issues/tracking-your-work-with-issues/using-issues/creating-issue-dependencies.md)).
  `is:blocked` and `blocked-by:` are search filters since
  [2025-08-21](https://blog.github.com/changelog/2025-08-21-dependencies-on-issues/).
- **Observed.** `is:blocked`, `-is:blocked` and `blocked-by:` work on Project items (`ProjectV2.items(query:)`), though
  the Projects filter page lists none of them. In one roadmap Project `is:blocked` returned exactly the open items with
  an open blocker.
- **Established.** No field type holds dependencies (`ProjectV2FieldType`), so there is no *Blocked by* column and no
  grouping by it. Neither a built-in workflow nor an issue status's automatic changes react to a dependency.
- **Observed.** Each roadmap Project has one open item with an open blocker whose `Status` is not `Blocked`.

**Issue statuses** (public preview since
[2026-11-23](https://blog.github.com/changelog/2026-11-23-issue-statuses-and-repository-boards-are-in-public-preview/))
put a status on the issue itself; the library's issues already show one.

- **Established.** A Project can sync its `Status` with it. This is
  [off by default](https://blog.github.com/changelog/2026-12-10-issue-statuses-and-repository-boards-public-preview-improvements-public-preview/)
  (2026-12-10) and switched in the web interface.
- **Established.** With sync on, an item follows the issue to the option of the same name, and moving the item changes
  the issue, and so every other synced Project. Closing gives the issue `Done`, reopening `Backlog`, assigning `Todo`,
  a linked pull request `In progress` or `In review`. A status with no option of its name leaves the item where it is,
  and `Planned` or `Blocked` is overwritten by the next status that has one
  ([about issue statuses](https://github.com/github/docs/blob/4810584fb4/content/issues/tracking-your-work-with-issues/learning-about-issues/about-issue-statuses.md)).

### 6. Milestones across repositories

- **Established.** A milestone belongs to one repository; a request for shared ones
  [is still open](https://github.com/orgs/community/discussions/6296) (comments to 2026-12-21).
- **Observed.** `milestone:"4.0"` on [godotengine Project 33](https://github.com/orgs/godotengine/projects/33) returns
  18 items of `godot` and 2 of `godot-proposals`; adding `repo:` narrows it.
- **Observed.** Grouped by Milestone, that Project shows **one** group `4.0` with all 20, under the due date and link of
  one repository's milestone. The library's `1.0.0` and MagicBot's `1.0.0` would merge the same way.
- **Without a Project** there is no `Status`, `Phase` or shared progress: each repository has its own milestone pages,
  and MagicBot has no milestones yet.

### 7. Limits and access

- **Established.** 50,000 items per Project, archived ones included; 50 fields, built-in ones included; 100 sub-issues
  per parent in up to eight levels. The documentation gives 50 options for a single-select field
  ([page](https://github.com/github/docs/blob/4810584fb4/content/issues/planning-and-tracking-with-projects/understanding-fields/about-single-select-fields.md));
  the limits that github.com serves inside a public
  [Project page](https://github.com/orgs/godotengine/projects/33) say 100, and 50 views. This roadmap is far below all
  of them.
- **Established.** A private Project is seen only by those given at least read access, and a public Project still shows
  an item only to someone who may see its repository
  ([visibility](https://github.com/github/docs/blob/4810584fb4/content/issues/planning-and-tracking-with-projects/managing-your-project/managing-visibility-of-your-projects.md)).
  So a private Project over public repositories is not readable by the public. Visibility is `updateProjectV2`'s
  `public`; access is `updateProjectV2Collaborators`, or the base role for members.

## How comparable projects do it

Public roadmap Projects over more than one repository. Their workflows cannot be read by outsiders, so what keeps them
current is not known.

| Project | Repositories seen | Own fields and views | Closed items' `Status` |
| --- | --- | --- | --- |
| [OpenTelemetry Go](https://github.com/orgs/open-telemetry/projects/186) | 2 | dates, size, priority; roadmap and filtered table views | 71 of 71 `Done` |
| [Godot 4.x rendering](https://github.com/orgs/godotengine/projects/33) | 2 | `Priority`, `Class`; table views | 36 of 36 `Done` |
| [Apache APISIX](https://github.com/orgs/apache/projects/273) | 8 | version fields; boards filtered `has:apisix-version` | none among the listed items |
| [k6 roadmap](https://github.com/orgs/grafana/projects/443) | 3 | `Status` only; one board | 12 of 12 `Released` |
| [Fluent UI React](https://github.com/orgs/microsoft/projects/786) | 2 | dates, month, priority; roadmap views by milestone | 55 of 55 `Done` |
| [Cargo](https://github.com/orgs/rust-lang/projects/37) | 2 | `Status` only; one board | 29 of 43 `Done`, the rest mixed |

**Common practice:** few own fields, `Status` moved to a finished value on closing, and views that are saved filters.

## Pitfalls & regrets

- Writing single-select options without their ids gives new ids. It clears item values and, on the evidence of
  finding 1, switches workflows off. Nothing reports it.
- `Item closed` is off in the two existing roadmap Projects, so the three shared issues will not turn `Done` there by
  themselves when they close.
- `Auto-close issue` is on in a new Project: moving an item to `Done` closes the issue, in every roadmap.
- A reopened issue stays `Done` without `Item reopened`.
- A filter value GitHub does not know matches everything (`is:nonsensevalue` returned all items). Check a view's filter
  through `items(query:)`.
- With sync off, an issue's header can read `Backlog` while its item reads `In progress`. With sync on, one board's move
  travels to others. On its launch the sync was on by itself and overrode `Item closed` targets
  ([feedback thread](https://github.com/orgs/community/discussions/212171), 2026-11); within days GitHub made it opt-in.

## Recommendation for this repo

A new, private Project for this roadmap, not a value in an existing one: an issue has one item per Project, so
SpartanLaboratories/.github#36, #89 and SpartanLabsBuildFramework#67 could not hold two places there.

1. `createProjectV2`; link the four repositories with `linkProjectV2ToRepository`.
2. Read the `Status` option ids, then `updateProjectV2Field` with `Todo`, `In progress`, `Done`, **each with its old
   id**. Read `workflows { name enabled }` again. If `Item closed` is on, nothing is left to do by hand.
3. Add `Initiative` and `Phase` as single-select fields. `Initiative` earns its place only if its values split this
   roadmap; the built-in `Repository` field already splits by repository.
4. Add every unit **and every existing sub-issue** with `addProjectV2ItemById` (adding twice is harmless). Set the
   values once, including `Done` for issues already closed.
5. Create the views through REST: a table grouped by `Phase`, and one filtered `is:open is:blocked`.
6. Leave sync off. It is a preview, it would share `Status` with every synced Project, and the default workflows cover
   closing already.
7. Optional, in the web interface: `Item reopened` with `Status: Todo`.

Leave out `Blocked` and `Planned`. Nothing sets them, `Blocked` repeats what the links already show, and it has drifted
in both existing Projects. If the three Projects are to share one set of options, add the two back with the same ids
rule, as hand-kept values.

What a person or script still does: add a new unit when its *blocked by* link is made, and set `Initiative` and `Phase`.

## Load-bearing claims

Docs paths are at `github/docs` commit `4810584fb4` (2026-12-23); links are in the findings.

1. New project, documented: "two workflows are enabled by default". Built-in automations.
2. Closing: items closed have "their status is set to **Done**". Built-in automations.
3. New project, observed: "six, not two". mtdowling/avoozl#1452, 2026-12-05.
4. Option ids: "Include this to preserve the option's identity during updates". Schema, `4810584fb4`.
5. Workflows: "Deletes a project workflow." is the one workflow mutation. Schema, `4810584fb4`.
6. Grouped views: "The field IDs to group items by (horizontal grouping). Supports a single field."
   REST description `969698b2f8`.
7. GraphQL view settings: "The ordered IDs of the fields visible in the view." Schema, `4810584fb4`.
8. Copy: "configured workflows (except any auto-add workflows)". `data/reusables/projects/what-gets-copied.md`.
9. Auto-add: "existing items matching your criteria will not be added"; the table gives Free 1. Adding items
   automatically.
10. Sub-issues: "newly added sub-issues of issues in your project will be automatically added". Staff reply,
    [discussion 139932](https://github.com/orgs/community/discussions/139932#discussioncomment-11779978), 2025-01-08.
11. One item per issue: "the existing item ID is returned instead". Using the API to manage projects.
12. Icon: "Blocked issues are marked with a \"Blocked\" icon on your project boards". Creating issue dependencies.
13. Filter: "`is:blocked` — returns all blocked issues".
    [Changelog, 2025-08-21](https://blog.github.com/changelog/2025-08-21-dependencies-on-issues/).
14. Sync default: "Syncing is off by default for both new and existing projects."
    [Changelog, 2026-12-10](https://blog.github.com/changelog/2026-12-10-issue-statuses-and-repository-boards-public-preview-improvements-public-preview/).
15. Sync effect: "its item moves to the project's **Status** option with the same name". About issue statuses.
16. Access: "only users granted at least read access can see the project". Managing visibility.
17. Item visibility: "someone must have the required permissions for the repository that the item belongs to".
    Managing visibility.
18. Fields: "You can use up to 50 fields in a project". About Projects.

## Gaps

- **Whether the default workflows stay on after an options change that keeps the three ids** is not tested. Step 2 of
  the recommendation reads the answer; the fallback is one web step per switched-off workflow.
- The mechanism that switched the workflows off is inferred from ids and times; GitHub documents nothing about it.
- What `Item added to project` and `Pull request linked to issue` set by default cannot be read and is not documented.
- Whether `Item closed` acts on an issue that is already closed when added is not established; step 4 sets it instead.
- Whether `Auto-add sub-issues to project` adds a sub-issue that lives in another repository than its parent is not
  documented. The library's and MagicBot's phases sit in their parents' repositories.
- Whether the sync setting is off in the two existing Projects cannot be read through the API.
- The date fields of a roadmap layout have no API setting in the calls listed here; no view above needs one.
- How the comparable projects configure their workflows is not visible.
