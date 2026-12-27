# The library on the build framework: as built

- **Covers:** [SpartanLaboratories/KotlinBottools#89](https://github.com/SpartanLaboratories/KotlinBottools/issues/89).
- **Plan:** [`plan.md`](plan.md). **Consequences:** [`consequences.md`](consequences.md).

## Deviations

### Two gating cases write "gradle properties" for the file's name

- **Plan:** [New gating cases](plan.md#new-gating-cases) names a case of `RootScriptsAgreementGatingTest` "the root's
  gradle.properties holds the group and one version", and one of `WorkflowsAgreementGatingTest` "the Release workflow
  starts by hand and on a pull request that changes it or gradle.properties, and on nothing else".
- **Built:** "the root's gradle properties hold the group and one version" and "the Release workflow starts by hand and
  on a pull request that changes it or gradle properties, and on nothing else". What they assert is the plan's.
- **Why:** a Kotlin function name in backticks cannot hold a full stop on the JVM.

### The published files differ in more places than the plan's list

- **Plan:** point 2 of [Acceptance](plan.md#acceptance) lists the only differences of the published files from the
  baseline's. For `bottools-core` it names `TextCodec` and `TextParser` in the classes jar and the sources jar. For the
  javadoc jars it names the removed page, the "View source" links, the marker's name as plain text and one rendering
  change in `RecordedTime.At`, and it calls the style sheet unchanged.
- **Built:** beside the listed differences, an entry-by-entry comparison shows the following.

  | Published file | Entry | Difference | Cause |
  |---|---|---|---|
  | sources jars of `bottools-core` and `bottools` | `EventLog.kt` | one sentence of the class KDoc | the plan's change to that KDoc |
  | `bottools-core`'s jar | `EventLog.class`, `EventLogKt.class` | line numbers only | the KDoc is one line longer |
  | javadoc jars of both | the page of `EventLog` | the same sentence | the plan's change to that KDoc |
  | javadoc jars of both | the six pages in `-event-log/` | the "View source" links into `EventLog.kt` point one line further down | the KDoc is one line longer |
  | javadoc jars of both | the index pages of `ConfigInputs`, `RecordedTime` and `RecordedTime.At`, and the constructor page of `Setting` | references to a constructor's parameters are links to the constructor's page; they were unresolved in `bottools-core`'s jar and named a page `--root--.html` in the umbrella's | Dokka `2.3.1` |
  | javadoc jars of both | the index pages of `BotToolsException` and `StorageException` | the same references: still unresolved in `bottools-core`'s jar, with another `data-unresolved-link` id; links to the constructor's page in the umbrella's | Dokka `2.3.1` |
  | javadoc jars of both | `suspend-catching.html` | the hash in the class name `commenttable@<hash>` of its code samples | the hash changes from run to run |
  | javadoc jars of both | the index page of the package `annotation`, the navigation, `scripts/pages.json` and, in `bottools-core`'s, `package-list` | no entry for `SupportedExtension` | its page is gone |
  | javadoc jars of both | `styles/dokka-styles.css` | the head comment only | the plan's change to that comment |

- **Why:** the causes in the table are checked. The baseline's sources with Dokka `2.3.1` in place of `2.3.0`, and
  nothing else changed, give exactly the differences the table puts down to Dokka, in both jars. Two builds of the
  baseline with Dokka `2.3.0` give two hashes. No signature, instruction or style rule differs.

### Two cases of `ReleasableMetadataIntegrationTest` stay, in the end-to-end tests

- **Plan:** [What goes](plan.md#the-builds-own-tests-what-goes) removes the class and says that the framework proves its
  seven cases.
- **Built:** the framework proves five of them. The other two are kept here:
  - `StrictPinConsumerEndToEndTest`, "the umbrella's POM manages every pinned module at the pin and holds no strictly";
  - `PublishToMavenLocalEndToEndTest`, "every module's metadata asks for the standard library at the build's Kotlin
    version". The expected version is the one the nested build's own Kotlin plugin reports.
- **Why:** the framework's tests read an umbrella's module metadata and not its POM, whose `dependencyManagement` block
  carries the pins to a Maven consumer, and they check that a `kotlin-stdlib` resolves, not which version is asked for.

### Four cases more than the plan's list

- **Plan:** [New gating cases](plan.md#new-gating-cases) lists nine cases, and
  `ConfigurationCacheReuseNonFunctionalTest` keeps its six.
- **Built:** beside those:
  - `RootScriptsAgreementGatingTest`, "the umbrella pins every feature module strictly and hands them all to the checks
    of its pins and its jars";
  - `RootScriptsAgreementGatingTest`, "no build script sets a group, a version or coordinates";
  - `WorkflowsAgreementGatingTest`, "no run of the Release workflow cuts off another, and the releases it is given reach
    the shared workflow";
  - `ConfigurationCacheReuseNonFunctionalTest`, "the umbrella's two jar guards and its metadata check pass in the first
    check".
- **Why:** each holds a setting whose loss fails no other test. Without the umbrella's `strictPins` and
  `umbrellaJars.modules` the framework checks no pin and skips both jar guards. A module's own `version` would replace
  the one of `gradle.properties`. Without `cancel-in-progress: false` one release can stop another halfway, and without
  `releases` the workflow only ever rehearses.
