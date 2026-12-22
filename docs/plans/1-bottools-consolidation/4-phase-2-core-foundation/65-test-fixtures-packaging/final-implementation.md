# Unpublished test fixtures: as built

What was built differs from [`plan.md`](plan.md) only where this file says so.

## Deviations

- **The metadata check in the publish build of the check proof.** Plan §6.7,
  `VerifyNoPublishedTestFixturesIntegrationTest`, case `check fails and no seeded module is published`, says
  `:named:verifyReleasableMetadata` and `:capable:verifyReleasableMetadata` are SUCCESS in the publish build. They are
  `UP_TO_DATE` there: the `check` build before it already ran and passed them on the same metadata. The case accepts
  SUCCESS or `UP_TO_DATE`, both of which mean the metadata check passed, so the fixtures check alone still holds the two
  publications back.
- **Cases beyond the tables of plan §8.** The test classes pin some behaviours the tables of §8.1, §8.2 and §8.5 do not
  list:
  - `TestFixturesScanComponentTest`: entries of a `variants` list that are not objects are dropped and not counted, and
    the failure for a file that is not JSON carries the parser's own words for the problem (`not parse properly`).
  - `TestFixturesScanDeterministicTest`: `findingsOf` renders a variant with no name as `'null'`, and a capability with
    no group or version as `null:<name>:null`; a capability name with the suffix in another case is no finding; and a
    `capabilities` entry that is not an object, or whose `name` is not a string, is ignored.
  - `SampleProjectComponentTest`, a class the plan does not name: `SampleProject.withTestFixtures` puts
    `java-test-fixtures` on the line before or after the convention plugin's, after it by default, and fails with
    `NoSuchElementException` for a missing build script and `IllegalArgumentException` for a script with no convention
    plugin line.
  - `TestFixturesSkipIntegrationTest`: the two modules' build scripts hold the two plugins in opposite orders.
  - `PublishToMavenLocalEndToEndTest`: no entry of `lib-a`'s published main, sources and javadoc jars names
    `FixtureGreeter`, and the main jar holds the module's own class.
  - `BuildLogicPluginsGatingTest`: `skip()` is called on the variants looked up by name.
  - `VerifyNoPublishedTestFixturesComponentTest`: the cause of a "cannot read" failure is the scan's own failure, of the
    same type and message; exactly 20 findings are all listed with no `... and N more` line; and the findings of several
    files are listed in the order of their paths.
  - `ConfigurationCacheReuseNonFunctionalTest`: `:lib-a:verifyNoPublishedTestFixtures` passes in the first `check`,
    has an outcome in the first publication and is up to date in the second of each, and `:lib-a:detektTestFixtures`
    passes in the first `check`. The publication's task graph holds no detekt task, so `detektTestFixtures` is not asserted there.
- **The compliant shape in test fixtures.** Plan §6.8, `DetektSuspendFunSwallowedCancellationIntegrationTest`, case
  `the rule's compliant shape passes in test fixtures`, says no line names `CompliantInFixtures.kt`. The case asserts
  that no finding line (one starting `e: `) names it, whatever the rule. The sample turns detekt's debug output on, and
  detekt then prints its own command line, `java -jar detekt-cli-2.0.0-alpha.6-all.jar --input …`, which lists every
  file it reads, `CompliantInFixtures.kt` among them.
- **A case name.** Plan §6.7's `the fixtures exist: their jar builds` (`TestFixturesSkipIntegrationTest`) is named `the fixtures exist - their jar builds`: Kotlin does not allow `:` in a backticked JVM name.
