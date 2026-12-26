# Snapshots on Maven Central's snapshot repository

For: [SpartanLaboratories/KotlinBottools#94](https://github.com/SpartanLaboratories/KotlinBottools/issues/94)
Read: 2026-12-26 (UTC). Everything was read anonymously; nothing was built, uploaded or run against Gradle or Maven.
Applies to: Gradle 9.7.1 (source tag `v9.7.1`; newest is 9.9.4, where the snapshot code cited here differs only in an
import line), `com.vanniktech.maven.publish` 0.37.0 (still the newest), maven-deploy-plugin 3.2.0, Maven 3.10, JReleaser
v1.27.0, nmcp v1.6.2.

## 1. Question

What does `https://central.sonatype.com/repository/maven-snapshots/` ask of an upload, what does it keep and for how
long, and can it take files that another job has built?

An answer has to hold these:

- the six `bottools` artifacts of one version go out as one set, with Gradle module metadata, sources and javadoc jars,
  and a consumer does not end up with a mixture of two builds;
- the job with the credentials runs neither the library's code nor its build;
- what a snapshot names outside the set is a released version;
- MagicBot reads it with no credential, and releases keep their monthly allowance.

## 2. Bottom line

- **Yes, a job that runs none of the library's code can upload what another job built.** The repository is a plain Maven 2
  repository written file by file with the Portal user token. No bundle, no signature, no validation. The release path
  (Publisher API) refuses snapshots, so it cannot be reused for the upload itself.
- **Do it with the workflow's own script and plain HTTP PUTs**, from the folder `publishToMavenLocal` already writes:
  rename `-SNAPSHOT` in the file names to one timestamp and build number for all six, PUT all files first and the
  `maven-metadata.xml` files last. File contents stay as built; Gradle maps the `-SNAPSHOT` names inside `.module`.
- **A build lives about 90 days from its upload**, also when it is the only build of its version: nothing older than 91
  days was found among 198 snapshot versions of 46 public artifacts. Renew when the newest build is 30 days old.
- **The owner does one thing once:** "Enable SNAPSHOTs" on the namespace in the Portal. No anonymous read shows whether
  it is on, and the Portal offers no way to switch it off. The token is the release token; it cannot be limited to
  snapshots, and Maven Central has no publishing without a stored secret.
- **Sonatype does not say whether snapshots count against the monthly limits.** The limits are worded in releases, and one
  project reports its usage figures did not move. Look at the Usage Center after the first upload.
- **MagicBot declares the repository snapshot-only and limited to the six modules**, its check runs with
  `--refresh-dependencies`, and it can assert that all `bottools` artifacts came from one upload.

## 3. Findings

Tiers: **consensus** (specification, official documentation or tool source), **practice** (what mature tools and projects
do), **observed** (anonymous reads of the live repository on 2026-12-26), **one report**.

### F1. Enabling (consensus, observed)

- Steps: Portal, [namespaces page](https://central.sonatype.com/publishing/namespaces), the namespace's menu, "Enable
  SNAPSHOTs", confirm; a badge then shows on the namespace
  ([snapshots page](https://central.sonatype.org/publish/publish-portal-snapshots/), last modified 2026-11-06).
- Who: an account that sees the namespace in the Portal. The page's scripts disable the button unless the namespace is
  verified and not yet enabled. Organization admins "manage all namespaces"
  ([organizations page](https://central.sonatype.org/publish/publish-portal-organizations/)). Whether a plain member can
  press it is not stated.
- Undoing: the Portal's scripts hold one call, `POST .../namespace/{id}/snapshotpublishing`, and no disable control. No
  documentation mentions switching it off.
- Without it an upload is refused with 403 (one report,
  [plugin issue 891](https://github.com/vanniktech/gradle-maven-publish-plugin/issues/891)); Sonatype's page does not say.
- **Nothing anonymous shows the state.** For `io/github/spartanlaboratories/bottools/maven-metadata.xml` the repository
  answers 404, which only says nothing has been uploaded. Directory URLs answer 200 with the same "not directly
  browseable" page whether or not they hold anything.

### F2. What is kept, and for how long (consensus for the number, observed for the rest)

- Sonatype: snapshots "are cleaned up after a period of time (currently 90 days)". It does not say what the days count
  from ([snapshots page](https://central.sonatype.org/publish/publish-portal-snapshots/)).
- Sample: artifact-level and version-level `maven-metadata.xml` of 46 artifacts (198 versions), among them okio, OkHttp,
  kotest, Jackson, Netty, Hibernate, Haze, Wire and Zipline. The oldest current build was 90.7 days old
  (`dev.chrisbanes.haze:haze:2.0.1-SNAPSHOT`, build `20260926.070608-221`), the next 90.4
  (`io.kotest:kotest-assertions-core:6.99.99.2797-SNAPSHOT`, build `20260926.140820-1`). Both still serve their `.pom`.
  Earlier kotest versions (`...2796`, `...2795`) answer 404.
- So the days count from the **upload of the build**, and the newest build of a quiet version goes too. This is an
  inference from a sharp boundary, not a documented rule.
- **Older builds of a version stay** while young enough: okio `3.19.0-20261019.004738-37.pom`, 68 days old, is still
  served although the version metadata now names build 48
  ([metadata](https://central.sonatype.com/repository/maven-snapshots/com/squareup/okio/okio/3.19.0-SNAPSHOT/maven-metadata.xml),
  [old pom](https://central.sonatype.com/repository/maven-snapshots/com/squareup/okio/okio/3.19.0-SNAPSHOT/okio-3.19.0-20261019.004738-37.pom)).
- `versioning/lastUpdated` is **not** the age of the build: the repository rewrites metadata later (Jackson
  `2.22.4-SNAPSHOT`: build of 2026-10-11, `lastUpdated` 2026-12-15). `versioning/snapshot/timestamp` is the build's.

### F3. Limits (consensus for the wording, one report for the answer)

- The [limits page](https://central.sonatype.org/publish/maven-central-publishing-limits/) tracks "file count, release
  size, and release count" per organization and month, enforced since 2026-10-01 with a 30-day grace period, and no
  change to those rules since then was found. Neither it, the
  [usage-reduction page](https://central.sonatype.org/publish/reducing-publishing-usage/) nor the
  [news archive](https://central.sonatype.org/news/archive/) (newest entry 2026-09-08) mentions snapshots.
- The [Usage Center page](https://central.sonatype.org/publish/publish-portal-usage-center/) defines file count as files
  "published across all releases in the current month".
- One project: snapshots "do not count toward the Portal's monthly limits", checked on its own Usage Center
  ([miho/VMF#96](https://github.com/miho/VMF/pull/96), 2026-11-17). Another stopped CI snapshots the same day out of
  caution ([descoped/dynamic-configuration#66](https://github.com/descoped/dynamic-configuration/pull/66)), with no
  evidence that they count.

### F4. Credentials (consensus)

- A snapshot upload sends the Portal user token as user name and password
  ([vanniktech 0.37.0, `publishToMavenCentral`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/MavenPublishBaseExtension.kt)),
  the same token a release uses. No signing key is needed.
- **No scope.** Generation asks for a display name and an expiry
  ([token page](https://central.sonatype.org/publish/generate-portal-token/)), and the Portal's token list prints "Scope:
  Unlimited" as fixed text (its scripts, 2026-12-26). The one narrowing is by account: an organization member "Can publish
  to namespaces to which they've been granted access", so a second account granted one namespace would hold a token for
  that namespace only, snapshots and releases alike.
- **No trusted publishing.** Neither Sonatype's token page, Publisher API page nor news archive offers OpenID Connect,
  and its [review of 2026](https://www.sonatype.com/blog/2026-a-year-of-progress-and-a-lot-of-waste-still-to-find)
  (2026-12-22) announces none.

### F5. Layout of a remote snapshot, and what Gradle reads (consensus, tool source)

- Per artifact, under `<group path>/<artifact>/1.0.0-SNAPSHOT/`: files named
  `<artifact>-1.0.0-<yyyyMMdd.HHmmss>-<n>[-classifier].<ext>`, their `.md5` and `.sha1` (Gradle adds `.sha256` and
  `.sha512`), and a `maven-metadata.xml` with `snapshot/timestamp`, `snapshot/buildNumber` and a `snapshotVersions` list.
  One level up, a `maven-metadata.xml` listing the versions.
- Gradle reads **only `timestamp` and `buildNumber`** from the version metadata
  ([`MavenMetadataLoader`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/software/dependency-management/src/main/java/org/gradle/api/internal/artifacts/repositories/maven/MavenMetadataLoader.java))
  and composes every file name from them. **All files of an artifact must belong to one timestamped build**: a `.module`
  or sources jar uploaded in a second step gets its own number and is not found.
- The `.module` names `-SNAPSHOT` files. Gradle replaces that with the timestamp
  ([`handleMavenSnapshotCompatibility`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/software/dependency-management/src/main/java/org/gradle/api/internal/artifacts/repositories/metadata/DefaultGradleModuleMetadataSource.java),
  [`normalizeRelativeUrl`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/software/dependency-management/src/main/java/org/gradle/api/internal/artifacts/repositories/resolver/DefaultExternalResourceArtifactResolver.java)).
  The built files are uploaded unchanged.
- `publishToMavenLocal` writes literal `-SNAPSHOT` names and `maven-metadata-local.xml`. Gradle would read literal names
  from a remote repository whose metadata has no timestamp, but Gradle, Maven and nmcp all upload timestamped names, and
  whether this repository accepts literal ones is untested. Rename.
- Publishing to a `file:` repository with `maven-publish` (not `publishToMavenLocal`) writes the timestamped layout
  directly; `publishToMavenLocal` uses a different writer.

### F6. The tools for uploading prebuilt files (tool source)

| Way | Takes the `publishToMavenLocal` folder | One timestamp for all six | Runs in the credential job | Verdict |
|---|---|---|---|---|
| The library's Gradle build (`publishToMavenCentral`) | builds its own | yes (build start time) | the library's build | fails the first requirement |
| `deploy:deploy-file` 3.2.0, once per artifact | yes: `file`, `pomFile`, `files`/`types`/`classifiers` | no, one per call | Maven and a downloaded plugin | works, second choice |
| JReleaser `nexus2` deployer | no: expects a timestamped staging folder | taken from that folder | JReleaser | adds nothing here |
| JReleaser `mavenCentral` deployer | no | no | - | refuses snapshots |
| nmcp `publishFileByFile` | no: rejects names without a timestamp | yes | a JVM or Gradle build with the plugin | needs the same staging |
| Own script, HTTP PUT | yes, with renaming | chosen by the script | the script | **recommended** |

- **`deploy:deploy-file`** sends everything it is given in one deploy request, so the main jar, POM, sources, javadoc and
  `.module` (`-Dfiles=... -Dtypes=module,jar,jar -Dclassifiers=,sources,javadoc`) form one build
  ([`DeployFileMojo`](https://github.com/apache/maven-deploy-plugin/blob/maven-deploy-plugin-3.2.0/src/main/java/org/apache/maven/plugins/deploy/DeployFileMojo.java)).
  Since Maven 3.10.0 server credentials are bound to repository origins
  ([settings reference](https://maven.apache.org/settings.html#Server_Repository_Origins)), so the job's `settings.xml`
  needs `<repositoryOrigins>`; snapshot deploys broke on it
  ([lettuce#3940](https://github.com/redis/lettuce/pull/3940)). The
  [Ubuntu 24.04 runner image](https://github.com/actions/runner-images/blob/main/images/ubuntu/Ubuntu2404-Readme.md) lists
  Maven 3.10.2.
- **JReleaser**: the Central Portal deployer says "Publication of snapshots is **not** allowed."
  ([reference](https://jreleaser.org/guide/latest/reference/deploy/maven/maven-central.html)). Its Nexus 2 deployer
  PUTs each staged file under its local name, metadata included, with no merge
  ([`Nexus2.deploy`](https://github.com/jreleaser/jreleaser/blob/v1.27.0/sdks/jreleaser-nexus2-java-sdk/src/main/java/org/jreleaser/sdk/nexus2/Nexus2.java)).
- **nmcp** renames timestamped names to a new timestamp, reads the remote build number and writes both metadata levels
  ([`publishFileByFile`](https://github.com/GradleUp/nmcp/blob/v1.6.2/nmcp-tasks/src/main/kotlin/nmcp/transport/publishFileByFile.kt)).
  It is the closest model for the script.

### F7. One consistent set (tool source; not tried)

- Each artifact has its own version metadata, and the umbrella's `strictly 1.0.0-SNAPSHOT` does not tell two builds apart.
  Gradle's own upload writes each artifact's files, then its metadata, artifact after artifact, so a consumer resolving
  during an upload, or after one that failed halfway, can get a new module beside an old one. It then keeps that for up to
  24 hours ([dependency caching](https://docs.gradle.org/9.7.1/userguide/dependency_caching.html)).
- Uploading **all files of all six first and the six version metadata files last** reduces the window to those few PUTs:
  files no metadata names are invisible to a floating consumer.
- **Pinning.** `bottools:1.0.0-<timestamp>-<n>` is a valid request
  ([`MavenResolver.composeUniqueSnapshotVersion`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/software/dependency-management/src/main/java/org/gradle/api/internal/artifacts/repositories/resolver/MavenResolver.java)),
  but the pinned umbrella's `.module` still asks for its modules at `1.0.0-SNAPSHOT`: old umbrella, newest modules.
  Pinning the set takes a `resolutionStrategy.eachDependency { useVersion(...) }` over all six, which Gradle applies to
  every edge, constraints included
  ([`NodeState.createEdge`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/software/dependency-management/src/main/java/org/gradle/api/internal/artifacts/ivyservice/resolveengine/graph/builder/NodeState.java)),
  and it needs the same timestamp and number on all six. A pin lasts at most as long as the build (F2).
- Gradle's `maven-publish` gives all publications of one run the same timestamp (the build's start) but numbers each
  artifact from its own remote metadata, so numbers can drift apart. A script can give all six one pair.

### F8. What the consumer declares (consensus)

- Sonatype shows the repository with no credential and a `content { includeModule(...) }` filter;
  `mavenContent { snapshotsOnly() }` narrows it further
  ([content filtering](https://docs.gradle.org/9.7.1/userguide/filtering_repository_content.html)).
- A changing module is cached for 24 hours; `--refresh-dependencies` ignores the cached entries
  ([dependency caching](https://docs.gradle.org/9.7.1/userguide/dependency_caching.html)).

## 4. How comparable projects do it

| Project or tool | What it does about snapshots |
|---|---|
| [vanniktech plugin 0.37.0](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/docs/central.md) | Sends `-SNAPSHOT` versions straight to the repository with Gradle's own upload; releases go as a bundle |
| [nmcp v1.6.2](https://github.com/GradleUp/nmcp/blob/v1.6.2/docs/src/content/docs/portal-faq.mdx) | Own file-by-file upload: all files of an artifact, then its metadata; artifacts in parallel unless set to 1 |
| [GradleUp's own snapshots](https://github.com/GradleUp/nmcp/blob/v1.6.2/docs/src/content/docs/development.mdx) | On its own bucket, a commit hash in the version (`1.4.3-SNAPSHOT-<sha>`), so a set cannot mix |
| [Moshi](https://github.com/square/moshi/blob/889013ec2edb8d8034902662a1dc8c4f3b3f8111/.github/workflows/build.yml) | Its own build uploads from CI on each default-branch push, token in the same job |
| [cloudsimplus#575](https://github.com/cloudsimplus/cloudsimplus/issues/575) (2026-10) | Uploads on every push, partly so the snapshot does not expire |

No project was found that orders metadata across artifacts. Floating snapshot consumers generally accept the window.

## 5. Pitfalls and regrets

- **Silent expiry.** A quiet library loses its snapshot after 90 days and consumers get "not found". An expired token or
  a disabled scheduled workflow does the same, slowly. Check the build's age, and alert on failure.
- **Freshness read from `lastUpdated`.** The repository rewrites it (F2). Read `snapshot/timestamp`.
- **Two uploads in one artifact.** `.module` or classifiers sent separately get their own build and vanish for Gradle.
- **Two writers.** Both read the same build number and overwrite each other's metadata: allow one upload per library at a
  time.
- **A snapshot dependency slips out.** `ReleasableMetadataScan.scan` reports external `-SNAPSHOT` versions only when the
  published version is a release, so the read-only job needs its own check for a snapshot: every `-SNAPSHOT` dependency
  in a `.pom` or `.module` is one of the six.
- **Release checks in the rehearsal.** `library-rehearse.yml` refuses a `-SNAPSHOT` coordinate and asks
  `repo1.maven.org` whether the version exists; a snapshot mode has to change both.
- **24-hour cache.** A check can pass on yesterday's build, and a restored dependency cache brings it to CI.
- **The namespace switch stays on.** It applies to every artifact of the namespace and has no self-service undo.
- **Maven 3.10** with the server id `central` and no declared origin sends no credential to this host.

## 6. Recommendation for this repo

**Build in the read-only job, upload from the credential job with the organization's own script**, as releases already do.
The library's build never sees the token; no third-party tool enters that job; one script controls the two things the
tools do not: one build pair for all six and metadata last.

Shape of the upload step (standard-library Python beside `library-publish.yml`'s release script):

1. Take the `publishToMavenLocal` folder from the read-only job. Refuse any coordinate not expected, and any external
   `-SNAPSHOT` dependency. Ignore `maven-metadata-local.xml`.
2. `timestamp` = now in UTC as `yyyyMMdd.HHmmss`; `n` = 1 + the highest `buildNumber` in the six remote version
   metadata files (404 counts as 0).
3. For each file of each artifact, replace `-1.0.0-SNAPSHOT` in the **name** with `-1.0.0-<timestamp>-<n>`; PUT it with
   its `.md5` and `.sha1` (Basic authentication, the token). Fail before step 4 if any PUT fails.
4. PUT the version metadata of the five modules, then the umbrella's, each with checksums; then merge the version into
   each artifact metadata.
5. Read the six version metadata files back and require the same pair in all.

The job needs the token only, not the signing key. **Renew** on every change to `main`, and when the newest build's
`snapshot/timestamp` is older than 30 days, which leaves two further months to notice a failure.
**The owner, once:** "Enable SNAPSHOTs" for `io.github.spartanlaboratories` (and, after the first upload, a look at the
Usage Center); note the token's expiry date.

Not `deploy:deploy-file`, although it needs less code: each call stamps one artifact with its own time, so no set can be
pinned, and it puts Maven, a plugin download and 3.10's origin settings into the credential job. It is the fallback if
writing `maven-metadata.xml` by hand is unwanted.

MagicBot (sketch, not run). In `settings.gradle.kts`, inside `dependencyResolutionManagement.repositories`:

```kotlin
maven("https://central.sonatype.com/repository/maven-snapshots/") {
    name = "centralSnapshots"
    mavenContent { snapshotsOnly() }
    content {
        listOf("", "-core", "-data-sqlite", "-http", "-stats", "-plugins")
            .forEach { includeModule("io.github.spartanlaboratories", "bottools$it") }
    }
}
```

The check against published files runs without the sibling checkout and with `--refresh-dependencies`, then proves one
build. Gradle's display name for a resolved unique snapshot is `group:module:1.0.0-SNAPSHOT:<timestamp>-<n>`:

```kotlin
val resolved = configurations.runtimeClasspath.flatMap { it.incoming.artifacts.resolvedArtifacts }
tasks.register("verifyOneBotToolsBuild") {
    doLast {
        val builds = resolved.get().map { it.id.componentIdentifier.displayName }
            .filter { it.startsWith("io.github.spartanlaboratories:bottools") }
            .map { it.substringAfterLast(':') }.toSet()
        check(builds.size == 1) { "bottools resolves from more than one upload: $builds" }
    }
}
```

No pin in normal use: the declaration stays `bottools:1.0.0-SNAPSHOT`, which the composite build also satisfies.

## 7. Load-bearing claims

Sonatype documentation pages: read 2026-12-26, last modified 2026-11-06. Gradle source: tag `v9.7.1`.

1. Snapshots are switched on per namespace in the Portal. "From there, select the \"Enable SNAPSHOTs\" menu option."
   <https://central.sonatype.org/publish/publish-portal-snapshots/>
2. They are removed after about 90 days. "-SNAPSHOT releases are cleaned up after a period of time (currently 90 days)."
   Same page.
3. No validation. "no validation is performed". Same page.
4. The Portal's bundle path refuses snapshots. "will result in a version cannot be a SNAPSHOT error".
   <https://central.sonatype.org/faq/snapshot-releases/>
5. The days count from the build's upload (inference). Version metadata of the oldest builds found:
   `<timestamp>20260926.070608</timestamp>`
   <https://central.sonatype.com/repository/maven-snapshots/dev/chrisbanes/haze/haze/2.0.1-SNAPSHOT/maven-metadata.xml>,
   `<timestamp>20260926.140820</timestamp>`
   <https://central.sonatype.com/repository/maven-snapshots/io/kotest/kotest-assertions-core/6.99.99.2797-SNAPSHOT/maven-metadata.xml>.
   Read 2026-12-26 00:18; these will have expired soon after, so re-test with whatever is then oldest.
6. Older builds of a version remain. `HTTP 200`, `last-modified: Mon, 19 Oct 2026` for
   <https://central.sonatype.com/repository/maven-snapshots/com/squareup/okio/okio/3.19.0-SNAPSHOT/okio-3.19.0-20261019.004738-37.pom>
7. Limits are on releases, files and size. "file count, release size, and release count".
   <https://central.sonatype.org/publish/maven-central-publishing-limits/>. "published across all releases in the current
   month". <https://central.sonatype.org/publish/publish-portal-usage-center/>
8. One project's snapshots did not move its usage figures. "the Usage Center numbers did not move".
   <https://github.com/miho/VMF/pull/96>, 2026-11-17.
9. A token has a name and an expiry, no scope. "Specify a display name and an expiration for the token".
   <https://central.sonatype.org/publish/generate-portal-token/>. The script of <https://central.sonatype.com/usertoken>
   holds `children:"Scope:"` followed by `children:" Unlimited "`.
10. A member publishes only where granted. "Can publish to namespaces to which they've been granted access".
    <https://central.sonatype.org/publish/publish-portal-organizations/>
11. The Portal offers enabling only, for verified namespaces. The script of
    <https://central.sonatype.com/publishing/namespaces> holds `"VERIFIED"!==s||o` for the button and one
    `/snapshotpublishing` call, a `POST`.
12. Gradle composes names from the timestamp and build number. `"metadata/versioning/snapshot/timestamp".equals(getContext())`.
    <https://github.com/gradle/gradle/blob/v9.7.1/platforms/software/dependency-management/src/main/java/org/gradle/api/internal/artifacts/repositories/maven/MavenMetadataLoader.java>
13. Gradle rewrites `.module` file URLs. `invalidFile.getUri().replace("SNAPSHOT", uniqueIdentifier.getTimestamp())`.
    <https://github.com/gradle/gradle/blob/v9.7.1/platforms/software/dependency-management/src/main/java/org/gradle/api/internal/artifacts/repositories/metadata/DefaultGradleModuleMetadataSource.java>
14. Substitution rules reach every dependency edge. `getDependencySubstitutionApplicator().applySubstitutions(`.
    <https://github.com/gradle/gradle/blob/v9.7.1/platforms/software/dependency-management/src/main/java/org/gradle/api/internal/artifacts/ivyservice/resolveengine/graph/builder/NodeState.java>
15. A unique snapshot's display name ends in the timestamp. `String.format("%s:%s:%s:%s"`.
    <https://github.com/gradle/gradle/blob/v9.7.1/platforms/software/dependency-management/src/main/java/org/gradle/api/internal/artifacts/repositories/resolver/MavenUniqueSnapshotComponentIdentifier.java>
16. Changing modules are cached a day, and can be refreshed. "for 24 hours"; "tells Gradle to ignore all cached entries".
    <https://docs.gradle.org/9.7.1/userguide/dependency_caching.html>
17. The upload authenticates with password credentials. `repository.credentials(PasswordCredentials::class.java)`.
    <https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/MavenPublishBaseExtension.kt>
18. `deploy-file` is one request. `repositorySystem.deploy(session.getRepositorySession(), deployRequest);`.
    <https://github.com/apache/maven-deploy-plugin/blob/maven-deploy-plugin-3.2.0/src/main/java/org/apache/maven/plugins/deploy/DeployFileMojo.java>
19. Maven 3.10 binds credentials to origins. "the credentials of a server are bound to the origins".
    <https://maven.apache.org/settings.html#Server_Repository_Origins>
20. JReleaser's Portal deployer takes no snapshot. "Publication of snapshots is **not** allowed."
    <https://jreleaser.org/guide/latest/reference/deploy/maven/maven-central.html>, read 2026-12-26.
21. nmcp needs timestamped names. `Regex("(-[0-9]{8}\\.[0-9]{6}-[0-9]+)(.*)")`.
    <https://github.com/GradleUp/nmcp/blob/v1.6.2/nmcp-tasks/src/main/kotlin/nmcp/internal/task/layout.kt>

## 8. Gaps

- **No upload was made.** Not shown: that the repository accepts the script's PUTs and metadata as described, that it does
  not rebuild metadata on upload, and that it takes or refuses literal `-SNAPSHOT` names. The first real upload, followed
  by an anonymous resolution from a scratch Gradle build, is the proof; plan it as part of the unit.
- **Retention is inferred** from public metadata. Not excluded: a second rule (last download, a minimum count of builds)
  that the sample did not expose. Sonatype calls 90 days the current figure.
- **Limits and snapshots:** no official statement.
- **The namespace's state** is unknown, and no anonymous read can tell it.
- **Sign-in pages were not opened.** The token and namespace statements come from documentation and from the scripts the
  Portal serves without a sign-in; a dialog shown only after sign-in could differ. No documented way to switch snapshots
  off; support might do it.
- **Trusted publishing:** absence of evidence. No Sonatype statement says it is not offered or not planned.
- **Not run:** the consumer's two Kotlin sketches (configuration cache included), pinning through `eachDependency`, and
  `deploy:deploy-file` with an empty first classifier under Maven 3.10.
