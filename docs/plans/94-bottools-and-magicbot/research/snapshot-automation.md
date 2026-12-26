# What publishes the snapshots, and what starts it

For: [SpartanLaboratories/KotlinBottools#94](https://github.com/SpartanLaboratories/KotlinBottools/issues/94)
Read: 2026-12-26 (UTC), anonymously or read-only; no workflow was started. Organization workflows at
SpartanLaboratories/.github `fc5516280b`; GitHub documentation as served that day.

## 1. Question

Where does the automation that publishes a library's snapshots live, what starts it, and where do its credentials
stand?

An answer has to hold these:

- nobody has to remember a snapshot, and none expires while MagicBot builds against it;
- the credentials stay in one place, in no library's repository, and never stand beside a library's code;
- a snapshot never holds up a landing or a release, and nothing that publishes a release can be started by it;
- it serves every library that asks for it and publishes nothing of one that does not.

## 2. Bottom line

- **It lives in SpartanLaboratories/.github, next to the release workflow**: a `library-snapshot.yml` with a list of the
  libraries that asked. A library's repository gets no workflow, no secret and no token.
- **A schedule starts it**, every few hours, with `workflow_dispatch` for an immediate run. It publishes a library when
  its default branch has moved past the last snapshot, or the last one is 30 days old. The last snapshot itself is the
  record: the commit goes into its POM.
- **Three jobs**: find what is due (no secret), build it in the rehearsal's read-only workflow, upload it from a job in
  the environment `maven-central` that runs none of the library's code.
- **Do not let a library ask.** A token that may ask SpartanLaboratories/.github to publish may also start a release
  there, or write to its `main`. A library that uploads by itself needs the credentials in its reach.
- **Maven Central offers no publishing without a stored secret.** The stored Portal token stays.
- **The owner's one-time step is "Enable SNAPSHOTs" on the namespace.** No new secret, token or GitHub App. The release
  process changes in two places: the rehearsal learns a snapshot mode, and each release is followed by the next
  `-SNAPSHOT` version on the library's default branch.

## 3. Findings

Tiers: **consensus** (official documentation or a specification), **practice** (what mature projects do),
**observed** (read from live repositories), **inference** (drawn from documented parts, not stated by them).

### F1. `schedule` (consensus, observed)

- [Events page](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule):
  the shortest interval is 5 minutes; a run uses the latest commit of the default branch, and only that branch; it "can
  be delayed during periods of high loads", worst at the start of each hour, and "some queued jobs may be dropped".
- Delays are large in practice. A weekly `0 2 * * 1` job ran between 08:01 and 16:32 on the last eight Mondays
  ([Litote's runs](https://github.com/Litote/motis-ktor-client/actions/workflows/publish-snapshot.yml)); two daily 05:00
  jobs started 3 to 8 minutes late
  ([deephaven](https://github.com/deephaven/deephaven-core/actions/workflows/nightly-publish-ci.yml),
  [Embrace](https://github.com/embrace-io/embrace-android-sdk/actions/workflows/publish-snapshot.yml)).
- In a public repository, schedules are "automatically disabled when no repository activity has occurred in 60 days".
  The documentation does not say what counts as activity. The repository that counts is the one holding the workflow,
  not the library's.
- The actor is a user: changing the default branch, or a commit that changes the cron line of a disabled workflow, makes
  that user the actor. Failure notifications go to who created the schedule, then to who last changed the cron line or
  re-enabled the workflow, if their settings ask for them
  ([notifications](https://docs.github.com/en/actions/concepts/workflows-and-actions/notifications-for-workflow-runs)).
- **A scheduled run on `main` passes the environment's `main` rule** (inference): the rule
  [is matched against `GITHUB_REF`](https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments#deployment-branches-and-tags),
  and for `schedule` that is the default branch.

### F2. From a library to another repository (consensus)

- `GITHUB_TOKEN` is [limited to the workflow's own repository](https://docs.github.com/en/actions/concepts/security/github_token).
- `workflow_run` cannot do it (inference): its keys are `workflows`, `types` and `branches`; none names a repository
  ([syntax](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#onworkflow_runworkflows)).
- Starting a workflow elsewhere takes a
  [fine-grained token or App permission](https://docs.github.com/en/rest/authentication/permissions-required-for-fine-grained-personal-access-tokens):
  `workflow_dispatch` needs **Actions: write**, `repository_dispatch` needs **Contents: write**. Neither can be limited
  to one workflow.
- What that adds, on SpartanLaboratories/.github:
  - Actions: write starts any `workflow_dispatch` workflow, `library-publish.yml` included, with any inputs; that is an
    irreversible release of any commit on a library's default branch. It also cancels, re-runs and disables workflows.
  - Contents: write writes to the repository. Unless a ruleset protects `main`, the holder rewrites the publish workflow,
    and the environment's `main` rule then lets the rewritten one read the secrets.
- A personal access token is a stored secret that, by default, organizations let
  [live 366 days at most](https://docs.github.com/en/organizations/managing-programmatic-access-to-your-organization/setting-a-personal-access-token-policy-for-your-organization).
  A GitHub App's installation token lasts an hour, but its private key never expires.
- **New:** since 2026-12-18, in public preview, a workflow can authenticate as a GitHub App
  [with its OIDC token and no private key](https://github.blog/changelog/2026-12-18-github-apps-now-trust-actions-workflows-as-credentials),
  for private Apps and workflows of the same organization only. It removes the stored key, not the permission above, and
  it does not reach from SpartanLabsGaming into SpartanLaboratories.

### F3. A shared workflow called by the library (consensus; the environment point is inference)

- A called workflow runs as the caller's run: the
  [`github` context is the caller's](https://docs.github.com/en/actions/reference/workflows-and-actions/reusing-workflow-configurations#github-context).
- It gets the secrets the caller passes. `secrets: inherit` passes all the caller's organization, repository and
  environment secrets, across repositories
  [of one organization or enterprise only](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#jobsjob_idsecretsinherit).
- An `environment` on a job of the called workflow is therefore the caller repository's. SpartanLaboratories/.github's
  environment `maven-central` is out of reach.
- So the credentials would have to be secrets of each library's repository, or organization secrets in **both**
  organizations. Either way,
  [anyone with write access to a library can read them](https://docs.github.com/en/actions/reference/security/secure-use#use-secrets-for-sensitive-information)
  by writing a workflow.

### F4. Publishing without a stored secret (consensus by absence)

- Sonatype's [token page](https://central.sonatype.org/publish/generate-portal-token/) requires a user token. No trusted
  publishing is documented or announced (see also F4 of [`central-snapshot-repository.md`](central-snapshot-repository.md)).
- GitHub's side is ready; the registry has to accept the OIDC token, and Central does not.

### F5. Knowing what is new and what was published (practice, observed)

| Record | Needs | Fails how |
|---|---|---|
| Version-level `maven-metadata.xml`, then the commit in that build's POM | nothing: anonymous reads | cannot say more than what was uploaded, which is the point |
| Its `lastUpdated` against the commit's date | nothing | the repository rewrites `lastUpdated`; a commit landing during a build is missed |
| Commit status or deployment on the library's commit | write access to the library: a new credential | |
| Repository variable | a token beyond `GITHUB_TOKEN`, which [has no variables permission](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#permissions) | drifts from what Central holds |
| Deployment that the `environment` creates | nothing | carries the publishing repository's commit, not the library's |

- Of the scheduled publishing workflows read, most upload unconditionally. One
  ([parallel-in-scope](https://github.com/monadrome/parallel-in-scope/blob/6f159100f5a691e5202dfbcbb34e45decc54892c/.github/workflows/snapshot.yml))
  asks the snapshot repository, comparing `lastUpdated` with the commit's day. One
  ([compose-fluent-ui](https://github.com/compose-fluent/compose-fluent-ui/blob/9e863ae958f349c9ddc9faa4299b090b87495ef4/.github/workflows/multiplatform_snapshot_build.yml))
  asks the branch for its last commit's age. None read records the commit in the POM; that part is this design's own.
  The POM's [`scm/tag`](https://maven.apache.org/pom.html#SCM) is the field nearest to it.

### F6. Concurrency and seeing a failure (consensus)

- By default, a newly queued run
  [cancels the `pending` one of its group](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency).
  Groups are per repository. A snapshot in `library-publish.yml`'s group `publish-<repository>` could therefore cancel
  a waiting release.
- Snapshot and release write to different places and need no ordering between them. Only snapshot uploads must not
  overlap: two would read the same build number.
- A run in SpartanLaboratories/.github is no check on any library's pull request or branch. A failure is a red run and a
  notification; nothing waits for it.

### F7. Secrets beside code (consensus)

- GitHub warns that the
  [jobs of a workflow "can interact with (and compromise) other jobs"](https://docs.github.com/en/actions/reference/security/secure-use#using-third-party-actions),
  and that artifacts from an unprivileged run are to be
  [treated with caution](https://docs.github.com/en/actions/reference/security/secure-use#mitigating-the-risks-of-untrusted-code-checkout).
- A separate hosted job is
  [a fresh machine](https://docs.github.com/en/actions/reference/security/secure-use#hardening-for-github-hosted-runners).
  What crosses is the artifact, so the upload job treats it as data: it checks every path against its own trusted list
  and runs nothing from it.
- An environment secret is
  [only available to jobs that reference the environment](https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments#environment-secrets),
  and a job reads only the secrets its workflow names. The snapshot upload names the two token secrets, not the signing
  key.
- [`deployment: false`](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#jobsjob_idenvironment)
  uses an environment's secrets without a deployment record, so snapshots do not bury the release history.

## 4. How comparable projects do it

All keep repository or organization secrets for their own workflow (none of these publish jobs names an environment),
and in all of them **the job that holds the secrets also runs the project's build**. The build-without-secrets split that
the organization's release workflow has is stricter than common practice. "Newest build" is the timestamp in the
snapshot repository's metadata, read 2026-12-26.

| Project (workflow at a pinned commit) | Started by | Publish job | A failed upload stops | Newest build |
|---|---|---|---|---|
| [OkHttp](https://github.com/lysine-dev/okhttp/blob/2fe847b8d81f538f6429486df6c45169db230617/.github/workflows/build.yml) | push to `main` | own job, waits for no test | nothing | 12-25 |
| [Okio](https://github.com/lysine-dev/okio/blob/0ad572ba4029cafea4c29c9749337ee68e8c5ed6/.github/workflows/build.yml) | push to `main` | own job, after tests | nothing | 12-17 |
| [Wire](https://github.com/square/wire/blob/f8f2420ef1c2e10a09e321ec74634a9a18c9c258/.github/workflows/publish-snapshot.yml) | push to `master` | own workflow; does nothing unless the version is a snapshot | nothing | 12-16 |
| [Moshi](https://github.com/square/moshi/blob/fda59acd68a0fc884c16f659fcaa899d67d3e7ec/.github/workflows/build.yml) | push | a step of the test job | that test job | 12-10 |
| [Turbine](https://github.com/cashapp/turbine/blob/8771a1b4565f30b4cb29e6847f3957d0d5321220/.github/workflows/build.yaml) | push to `trunk` | the build job | the docs deploy after it | 12-15 |
| [Zipline](https://github.com/cashapp/zipline/blob/eb45ce3fadaddc13a0ca31f363e7dee5261ef59c/.github/workflows/build.yaml) | push to `trunk` | own job, after tests | the docs deploy after it | 12-17 |
| [Coil](https://github.com/coil-kt/coil/blob/a03f872946770e4f8fecee6eed52e5fbc3f5af59/.github/workflows/ci.yml) | push to `main` | own job, after tests, queued in a group | nothing | 12-24 |
| [detekt](https://github.com/detekt/detekt/blob/d8ea649f0970a2b0b2ecdfd5e95d17a700220550/.github/workflows/deploy-snapshot.yaml) | push to `main` | own workflow | nothing | 12-24 |
| [Shadow](https://github.com/GradleUp/shadow/blob/d3a1c3fbbef414654a1bfe9ae27d00b590398fb8/.github/workflows/build.yml) | push to `main` | own job, after the build | nothing | 12-16 |
| [Kotest](https://github.com/kotest/kotest/blob/6c89b693afe6080a9b98dd602cd132d752601379/.github/workflows/master.yml) | push to `master` | reusable workflow of its own repository, `secrets: inherit` | the other platforms' legs | 12-25 |
| [Embrace](https://github.com/embrace-io/embrace-android-sdk/blob/37e6f7e296f573158d35e18cd01cc9f918561f05/.github/workflows/publish-snapshot.yml) | daily schedule, by hand | own workflow | nothing | 12-25 |
| [deephaven](https://github.com/deephaven/deephaven-core/blob/e7efbbb1007569215ac1f946794e810e913d8952/.github/workflows/nightly-publish-ci.yml) | daily schedule, by hand | own workflow; a failure posts to chat | nothing | 12-25 |
| [motis-ktor-client](https://github.com/Litote/motis-ktor-client/blob/693c9ca70a0340e5d70f81d7f671346817bdb924/.github/workflows/publish-snapshot.yml) | weekly schedule, by hand | own workflow | nothing | 12-21 |

Push to the default branch is the common practice. A schedule is the minority choice, used alone for nightlies or beside
a push to renew or retry
([parallel-in-scope](https://github.com/monadrome/parallel-in-scope/blob/6f159100f5a691e5202dfbcbb34e45decc54892c/.github/workflows/snapshot.yml):
push, every third day, by hand). No project was found that publishes another repository's snapshots from a central one.

## 5. Pitfalls and regrets

- **The schedule switches itself off** after 60 quiet days in SpartanLaboratories/.github, however busy the library is.
  A job inside it cannot be relied on to report that. Put the alarm where the snapshot is consumed.
- **Do not give a job of this workflow `actions: write`** (to re-enable itself, or to dispatch one run per library):
  dispatch events made with `GITHUB_TOKEN` do start runs, so the job could start a release.
- **`queue: single`, the default, drops pending runs.** Harmless between snapshot runs, since each run looks at every
  library; not harmless if the group is shared with releases.
- **An environment rule added for releases stalls snapshots.** Required reviewers or a wait timer on `maven-central`
  would hold every scheduled upload.
- **The `main` rule is only as strong as write access to `main`.** Check that a ruleset guards it.
- **A matrix fails as one.** An upload job that simply `needs` the build matrix is skipped for all libraries when one
  build fails. Run it on `!cancelled()` and let each leg fail on its own missing artifact; set `fail-fast: false`.
- **One artifact name.** The rehearsal uploads `unsigned-files`; several libraries in one run need one name each.
- **A release commit is not a failure.** A default branch that holds a release version must end the run cleanly, or
  every run is red until the next `-SNAPSHOT` lands.
- **A library that needs an unreleased sibling stops getting snapshots.** The build job has no sibling checkout, so what
  the library's `main` uses of another library has to be released first. The same holds for the pending WebTools release.
- **Freshness from `lastUpdated`** skips work that is due (see F5).
- **Overlapping uploads.** Coil queues its snapshot jobs to avoid HTTP 429 from Sonatype.

## 6. Recommendation for this repo

**A scheduled workflow in SpartanLaboratories/.github that pulls; libraries push nothing to it.** It is the one option
that keeps the Portal token in the single environment it already stands in, gives no repository a means to start a
release, and renews a quiet library without anyone acting. The price is delay: hours, not minutes. MagicBot's daily work
is not waiting on it, since it builds the library from a sibling checkout or a pinned commit.

Push-on-every-landing, the common practice, is rejected only because it puts the token in each library's reach.

### Shape

`library-snapshot.yml`, on `schedule` (`17 */3 * * *`) and `workflow_dispatch` with no inputs; workflow `permissions:
contents: read`; `concurrency: { group: library-snapshot, cancel-in-progress: false }`.

A list beside it, changed by pull request; being on it is how a library asks:

```json
[{ "repository": "SpartanLaboratories/KotlinBottools",
   "java-version": "21",
   "modules": ":bottools-core :bottools-data-sqlite :bottools-http :bottools-stats :bottools-plugins :bottools",
   "artifacts": ["bottools-core", "bottools-data-sqlite", "bottools-http",
                 "bottools-stats", "bottools-plugins", "bottools"] }]
```

1. **`find`** (no secret). For each entry: the head of the default branch; the newest snapshot build of the **last**
   artifact listed, and the commit in its POM. Due when there is none, the commit differs, or `snapshot/timestamp` is
   older than 30 days. The last artifact's metadata is uploaded last, so a half-done upload stays due.
2. **`build`**, a matrix over `library-rehearse.yml` in a new snapshot mode, `fail-fast: false`: accepts and requires
   `-SNAPSHOT`, skips the question whether Central has the version, refuses any `-SNAPSHOT` dependency outside the set,
   keeps the files under a name per library, and publishes nothing when the version is not a snapshot.
3. **`upload`**, the same matrix, `environment: { name: maven-central, deployment: false }`, no checkout, no cache. It
   refuses any file outside the library's group and listed artifacts, writes the commit into each POM's `<scm><tag>`, and
   uploads as [`central-snapshot-repository.md`](central-snapshot-repository.md) §6 lays out.

`library-publish.yml` stays as it is, and releases go on refusing snapshots. The two workflows share the rehearsal and
the two token secrets, not a concurrency group.

**The alarm.** MagicBot's check against published files already reads each resolved build's timestamp; let it fail when
the build is older than 45 days. A healthy one is never much older than 30, so this leaves about six weeks to act. It
needs no credential and does not depend on the schedule. A sketch for the task in that companion file, not run:

```kotlin
val stamp = DateTimeFormatter.ofPattern("yyyyMMdd.HHmmss")
val built = LocalDateTime.parse(builds.single().substringBeforeLast('-'), stamp).toInstant(ZoneOffset.UTC)
check(Duration.between(built, Instant.now()).toDays() < 45) { "the bottools snapshot has stopped being renewed" }
```

### One-time steps of the owner

- "Enable SNAPSHOTs" for `io.github.spartanlaboratories` (and for the games namespace when a library of it asks).
- See that `maven-central` holds a valid Portal token and note its expiry; leave that environment without reviewers or a
  wait timer.
- See that a ruleset guards `main` of SpartanLaboratories/.github.

### Changes to the release process

- The snapshot mode of the rehearsal, the new workflow, its list and its upload script, in SpartanLaboratories/.github.
  That repository is the only place the snapshot automation lands.
- After each release, the library's default branch gets the next `-SNAPSHOT` version.
- The library's own publishing documentation is brought in line: the "Publishing" section of `CONTRIBUTING.md` still
  describes a by-hand Gradle publish from a local machine.
- Optionally, whoever lands a change runs `gh workflow run library-snapshot.yml` to skip the wait. It uses the access
  that starting a release already takes. The schedule stays the guarantee.

## 7. Load-bearing claims

All read 2026-12-26. GitHub documentation is unversioned. Claims about the snapshot repository itself are in
[`central-snapshot-repository.md`](central-snapshot-repository.md) §7.

1. `GITHUB_TOKEN` stops at its repository: "permissions are limited to the repository that contains your workflow".
   <https://docs.github.com/en/actions/concepts/security/github_token>
2. Dispatch permissions. The table of repository permissions for "Actions" lists
   `POST /repos/{owner}/{repo}/actions/workflows/{workflow_id}/dispatches` as `write`; that for "Contents" lists
   `POST /repos/{owner}/{repo}/dispatches` as `write`.
   <https://docs.github.com/en/rest/authentication/permissions-required-for-fine-grained-personal-access-tokens>
3. Dispatches made with the run's own token start runs: "`workflow_dispatch` and `repository_dispatch` events always
   create workflow runs." <https://docs.github.com/en/actions/concepts/security/github_token>
4. A called workflow belongs to the caller: "the `github` context is always associated with the caller workflow".
   <https://docs.github.com/en/actions/reference/workflows-and-actions/reusing-workflow-configurations>
5. Inheriting secrets: "across repositories within the same organization, or across organizations within the same
   enterprise". <https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax>
6. Writers can read secrets: "Any user with write access to your repository has read access to all secrets".
   <https://docs.github.com/en/actions/reference/security/secure-use>
7. Schedules: "The shortest interval you can run scheduled workflows is once every 5 minutes." "some queued jobs may be
   dropped". <https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows>
8. Sixty days: "scheduled workflows are automatically disabled when no repository activity has occurred in 60 days". Same
   page.
9. Environment branch rule: "rule is matched against the `GITHUB_REF` of the workflow run".
   <https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments>
10. No deployment record: "use an environment's secrets and variables without creating a deployment object".
    <https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax>
11. Pending runs are replaced: "any existing `pending` job or workflow in the same concurrency group will be canceled".
    <https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency>
12. Central takes a token: "You must use a user token to publish artifacts".
    <https://central.sonatype.org/publish/generate-portal-token/>
13. Token lifetime: "tokens to expire within 366 days".
    <https://docs.github.com/en/organizations/managing-programmatic-access-to-your-organization/setting-a-personal-access-token-policy-for-your-organization>
14. App keys: "Private keys do not expire and instead need to be manually revoked."
    <https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/managing-private-keys-for-github-apps>
15. App federation is a preview for one organization: "now in public preview"; "and workflows in that same organization".
    <https://github.blog/changelog/2026-12-18-github-apps-now-trust-actions-workflows-as-credentials>, 2026-12-18.
16. Jobs are no wall by themselves: "The individual jobs in a workflow can interact with (and compromise) other jobs."
    <https://docs.github.com/en/actions/reference/security/secure-use>
17. Coil's queue: "Queue snapshot jobs to avoid overlapping uploads to Sonatype (HTTP 429)."
    <https://github.com/coil-kt/coil/blob/a03f872946770e4f8fecee6eed52e5fbc3f5af59/.github/workflows/ci.yml>

## 8. Gaps

- **Nothing was run.** Not shown: the workflow shape, a scheduled upload passing the environment rule, the POM edit, the
  age check. The first real run is the proof.
- **"Repository activity" is undefined** in the documentation; third-party accounts disagree. Whether GitHub warns before
  disabling a schedule was not found.
- **The environment of a called workflow's job being the caller's** follows from F3's two documented points; no sentence
  stating it outright was found.
- **The environment's secrets** were not looked at: whether the token is stored there and when it expires is unknown.
- **Trusted publishing on Central:** absence of evidence; no statement that it is planned or ruled out.
- **One run for several libraries:** whether code in one library's build could plant an artifact under another library's
  name in the same run was not established. The path check in `upload` does not settle it. With one library on the list
  it does not arise; before a second joins, settle it or give each library a workflow of its own.
- **Private libraries** are not served: the rehearsal checks out with the run's own token. None is known to ask.
- **Whether snapshot uploads count against Central's monthly limits** is open (companion file, F3); a landing-triggered
  design uploads more often than a release one.
