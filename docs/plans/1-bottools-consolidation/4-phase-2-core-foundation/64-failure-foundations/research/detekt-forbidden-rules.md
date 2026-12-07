# detekt `ForbiddenMethodCall` and `ForbiddenImport` at 2.0.0-alpha.6

## 1. Question

How do detekt 2.0.0-alpha.6's `ForbiddenMethodCall` and `ForbiddenImport` enforce two source guards, and how
exactly must they be configured in `config/detekt/detekt.yml`, which is the one shared root config read through
`buildUponDefaultConfig = true`?

Requirements an answer must meet:

- Guard 1: no source in the library modules (every source set: main, test, test fixtures) calls the standard
  library's `kotlin.mapCatching` or `kotlin.recoverCatching` (top-level `inline` extension functions on
  `kotlin.Result`, package `kotlin`).
- Guard 2: no source file of `bottools-core` (main, test, test fixtures) imports `java.time.Instant`,
  `java.time.Clock` or `java.time.Duration`; other `java.time` types stay allowed there and no other module is
  covered.
- detekt stays at 2.0.0-alpha.6 and no plugin is added. The build has one type-resolving task per compilation
  (`detektMain`, `detektTest`, later `detektTestFixtures`) plus the plain `detekt` task (no classpath), all on
  `check`.
- Each guard must be provable by a nested Gradle build that seeds a violation and reads detekt's console output.

## 2. Bottom line

- Use detekt for both guards; no test over the sources is needed. `ForbiddenMethodCall` matches by resolved callable:
  the plain name `kotlin.mapCatching` (and `kotlin.recoverCatching`) matches the top-level extension functions of
  package `kotlin`, with no receiver or parameter types. The rule requires type resolution, so it runs only in
  `detektMain` / `detektTest` / `detektTestFixtures`; the plain `detekt` task skips it silently (one debug-level log
  line, nothing else). A `methods:` list in the user config replaces the five defaults; it does not merge.
- `ForbiddenImport` is PSI-only (no type resolution, so it also runs in the plain `detekt` task) and matches the
  import's fully qualified name, with the alias stripped, against anchored glob patterns (`*` = any characters,
  dots escaped). `java.time.Instant` matches exactly `import java.time.Instant` and its aliased form; it does not
  match `import java.time.*`, and it never sees a fully qualified name written in code. At alpha.6 a star import
  is matched as `java.time` (without the star), which neither `java.time.Instant` nor `java.time.*` matches; the
  default-active `WildcardImport` rule is what fails `import java.time.*`.
- Scope guard 2 with the rule-level `includes: ['**/bottools-core/**']` in the one shared config. At alpha.6 the
  filter is matched against the file's path relative to the base path (the root project directory, which the
  Gradle plugin sets by default), prefixed with `./`; this is the same mechanism and the same glob shape as the
  default `excludes: ['**/test/**', ...]` on `TooGenericExceptionCaught`. A second config file for one module also
  works (later `--config` files win per key) but adds a file and a per-module line for no gain.
- Console line (the default `LiteIssuesReport`): `e: <absolute path>:<line>:<col> <message> [<RuleId>]`, where the
  message is ``The method `kotlin.mapCatching` has been forbidden: <reason>`` or ``The import `java.time.Instant`
  has been forbidden: <reason>``. A single finding fails the task: rules default to severity `Error` and the
  Gradle plugin's `failOnSeverity` defaults to `Error`; alpha.6 has no `maxIssues`.
- Two behaviours differ in alpha.7 (released 2026-11-29): star-import matching was fixed and function types with a
  receiver became matchable in signatures. Neither affects the recommended configuration, provided the guard does
  not rely on a `java.time` star-import entry.

## 3. Findings

Tier labels: **consensus** = specification or several independent credible sources; **common practice** = what
detekt's own sources and tests visibly do; **single source** = one source's statement. All source links are at tag
`v2.0.0-alpha.6` of `detekt/detekt` unless stated. Base URL:
`https://github.com/detekt/detekt/blob/v2.0.0-alpha.6/`.

### 3.1 `ForbiddenMethodCall` matching (question 1)

1. **Matching is by resolved callable, through the Kotlin Analysis API.** The rule implements
   `RequiresAnalysisApi`, and for each call expression, binary/unary operator, dot-qualified selector and callable
   reference it calls `resolveToCall()` inside `analyze(expression) { ... }`, takes the successful call's symbol
   (plus its overridden symbols), and tests it against each configured `FunctionMatcher`. An unresolved call is
   skipped without a message (`call.successfulCallOrNull<KaCall>() ?: return`). Tier: common practice (rule
   source). Source:
   `detekt-rules-style/src/main/kotlin/dev/detekt/rules/style/ForbiddenMethodCall.kt` (`ForbiddenMethodCall.check`).
2. **Two `value` forms exist, chosen by whether the string contains parentheses.**
   `FunctionMatcher.fromFunctionSignature` yields `NameOnly(fqName)` for a value with no `( )` and
   `WithParameters(fqName, parameters)` otherwise. `NameOnly.match(symbol)` compares
   `symbol.callableId.asSingleFqName().asString()` with the value, so for a top-level function the value is
   `<package>.<name>`; `WithParameters` additionally requires the list `[receiver type, value parameter types...]`
   to equal the written parameters. Tier: common practice (matcher source). Source:
   `detekt-psi-utils/src/main/kotlin/dev/detekt/psi/FunctionMatcher.kt` (`FunctionMatcher.NameOnly.match`,
   `FunctionMatcher.WithParameters.match`, `FunctionMatcher.fromFunctionSignature`).
3. **A top-level extension of package `kotlin` is matched by `kotlin.<name>`; the receiver is the first parameter
   only in the signature form.** The rule's own documentation: "If you want to forbid an extension function like
   `fun String.hello(a: Int)` you should add the receiver parameter as the first parameter like this:
   `hello(kotlin.String, kotlin.Int)`." The rule's spec `Should distinguish between runCatching - #4448` forbids the
   two standard-library `runCatching` overloads (`public inline fun <R> runCatching`, `public inline fun <T, R>
   T.runCatching`, both `inline`, both generic, both in package `kotlin`) by `kotlin.runCatching(() -> R)` and
   `kotlin.runCatching(T, (T) -> R)`, each reporting exactly the intended call. So `inline` and generic extension
   functions of package `kotlin` match. Tier: common practice (the spec is detekt's own test of the same kind of
   function). Sources: `ForbiddenMethodCall.kt` (`methods` `@Configuration` text);
   `detekt-rules-style/src/test/kotlin/dev/detekt/rules/style/ForbiddenMethodCallSpec.kt` (nested class
   `Should distinguish between runCatching - #4448`, and `should report extension functions`,
   `work with generic extensions`).
4. **Type parameters and function types in a signature.** Type parameters are written by name (`T`, `R`), type
   arguments of class types are omitted, and a function-typed parameter is `kotlin.Function{N}` (N = number of
   parameters), or a lambda form such as `(T) -> R` that is rewritten to it. For `mapCatching`, the full signature
   form would therefore be `kotlin.mapCatching(kotlin.Result, kotlin.Function1)`; it is more fragile than the name
   and nothing in the guard needs it, because the standard library declares one `mapCatching` and one
   `recoverCatching`. Tier: common practice (matcher source and spec). Source: `FunctionMatcher.kt`
   (`changeIfLambda`, `KaType.asFqNameString`); `ForbiddenMethodCall.kt` (`methods` `@Configuration` text).
5. **Function references.** `visitCallableReferenceExpression` calls the same check on
   `expression.callableReference`, and the rule's KDoc lists `val myPrintln : () -> Unit = ::println` as
   non-compliant. The spec covers a bound member reference (`calendar::compareTo`); no spec covers an unbound
   extension reference such as `Result<Int>::mapCatching`. Tier: common practice for references in general; that an
   extension reference is reported is **not established by a test** (see Gaps).
6. **The two functions are declared exactly once, in package `kotlin`, as `@InlineOnly public inline` extension
   functions on `Result<T>`** (Kotlin 2.3.0 `Result.kt`, `package kotlin`), so the plain name cannot collide with a
   same-named function of another package. Tier: consensus (stdlib source). Source:
   `https://github.com/JetBrains/kotlin/blob/v2.3.0/libraries/stdlib/src/kotlin/util/Result.kt`.
7. **Type resolution and the plain `detekt` task.** `RuleDescriptor.getRules` computes
   `executable = AnalysisMode.full -> true; AnalysisMode.light -> rule !is RequiresAnalysisApi`, and registers the
   rule with `active = active && executable`. The Gradle plugin passes `--analysis-mode light` when the task's
   classpath is empty and `full` with `--classpath` otherwise (`ClasspathArgument`). So in the plain `detekt` task
   the rule is dropped without an error; the only trace is `log { "The rule '$ruleId' requires type resolution but
   it was run without it." }`, which is printed only when `debug` is on. Tier: common practice (core source).
   Sources: `detekt-core/src/main/kotlin/dev/detekt/core/RuleDescriptor.kt`;
   `detekt-gradle-plugin/src/main/kotlin/dev/detekt/gradle/invoke/CliArgument.kt` (`ClasspathArgument`);
   `detekt-core/src/main/kotlin/dev/detekt/core/tooling/Lifecycle.kt` (`log = settings::debug`).
8. **The detekt docs page** lists `ForbiddenMethodCall` as "Requires type resolution: Yes" and not active by
   default, and `ForbiddenImport` as not active by default with options `forbiddenImports` and `allowedImports`.
   Tier: consensus with the source. Source: `https://detekt.dev/docs/2.0.0-alpha.6/rules/style/`.

### 3.2 `methods` replaces the defaults (question 2)

9. **List values are replaced per key, not merged.** `CompositeConfig.valueOrDefault` returns the first
   (user-side) config's value if it has the key, else the second (default) config's, so a user `methods:` list
   replaces the five defaults (`kotlin.io.print`, `kotlin.io.println`, the two `BigDecimal.<init>` entries,
   `kotlin.system.measureTimeMillis`) entirely. With `buildUponDefaultConfig`, `workaroundConfiguration` builds
   `CompositeConfig(declaredConfig, getDefaultConfiguration())`, so the user file is the first lookup. The same
   holds for the `forbiddenImports` list and for the rule-level `includes` / `excludes` lists. A maintainer
   confirms it: "Nope, the user will have to provide the new array which will override the existing one"
   (open issue 6053, "Give option to merge default config"). Tier: consensus (core source plus maintainer
   statement). Sources: `detekt-core/src/main/kotlin/dev/detekt/core/config/CompositeConfig.kt`;
   `detekt-core/src/main/kotlin/dev/detekt/core/tooling/ProcessingSpecSettingsBridge.kt`
   (`workaroundConfiguration`); `https://github.com/detekt/detekt/issues/6053`.
10. **Entry shape.** Each entry of `methods` / `forbiddenImports` is either a plain string or a map with `value`
    and `reason`; any other shape is a configuration error. Source:
    `detekt-api/src/main/kotlin/dev/detekt/api/ConfigProperty.kt` (`getValuesWithReasonOrDefault`). Tier: common
    practice.

### 3.3 `ForbiddenImport` matching (question 3)

11. **No type resolution.** `ForbiddenImport` does not implement `RequiresAnalysisApi`; it visits
    `KtImportDirective`s, so it runs in every detekt task, including the plain one. Source: `ForbiddenImport.kt`
    (`ForbiddenImport.visitImportDirective`). Tier: common practice.
12. **Glob over the imported fully qualified name.** Each `forbiddenImports` value goes through
    `String.pathGlobToRegex()`: dots are escaped, `*` becomes `.*`, `?` becomes `.`, and the regex must match the
    whole name (`matches`). `java.time.Instant` therefore matches only `java.time.Instant`; `java.time.*` would
    match every `java.time.<anything>` including `OffsetDateTime`, which must stay allowed, so the guard lists the
    three names. The spec confirms exact names, `kotlin.Since*`, `*.R.*`, and that `net.example.R.dimen` does not
    match `net.example.R.dimension`. Sources: `detekt-psi-utils/src/main/kotlin/dev/detekt/psi/GlobToRegex.kt`;
    `detekt-rules-style/src/test/kotlin/dev/detekt/rules/style/ForbiddenImportSpec.kt`. Tier: common practice.
13. **Aliases are caught; the star is dropped; fully qualified names in code are not seen.** The rule reads
    `importDirective.importedFqName`. In the Kotlin PSI, `importedFqName` is built from the imported reference
    only: the alias lives in a separate `KtImportAlias` and the `*` of `import a.b.*` is a separate token
    (`isAllUnder`). So `import java.time.Instant as JavaInstant` is reported as `java.time.Instant`, and
    `import java.time.*` is matched as `java.time`, which neither `java.time.Instant` nor `java.time.*` matches (the
    pattern `java.time` does). detekt's issue 9564 (closed 2026-08-30, after alpha.6) states the same: "`KtImportDirective.importedFqName` drops the trailing star,
    so `import java.util.*` reports its name as `java.util`", fixed in a later release (PR 9673, which switches to
    `importPath?.pathStr`). A type or call written fully qualified in code (`java.time.Instant.now()`) has no
    import directive, so `ForbiddenImport` never sees it. Tier: consensus (PSI source plus the maintainers' issue).
    Sources: `ForbiddenImport.kt`;
    `https://github.com/JetBrains/kotlin/blob/v2.3.0/compiler/psi/psi-api/src/org/jetbrains/kotlin/psi/KtImportDirective.java`
    (`getImportedFqName`, `isAllUnder`, `getImportPath`); `https://github.com/detekt/detekt/issues/9564`.
14. **`WildcardImport` is active by default and covers the star case.** The default config has
    `WildcardImport: active: true` with `excludeImports: ['java.util.*']`, so `import java.time.*` already fails the
    build in this configuration. Source: `detekt-core/src/main/resources/default-detekt-config.yml` (under
    `style:`). Tier: common practice (default config).

### 3.4 Limiting a rule to one module (question 4)

15. **How the path filter is applied.** `Analyzer.analyze` skips a rule for a file when the rule's own config, or its
    rule-set's config, has `includes` / `excludes` that ignore the file. The test path is
    `Path(".", file.absolutePath().relativeTo(basePath).toString())`, i.e. `./<path relative to the base path>`;
    patterns are `glob:` patterns of `java.nio.file.FileSystem.getPathMatcher` (a `regex:` prefix throws; no prefix
    means glob), so `/` in a pattern is the separator on both Windows and Linux. `includes` empty means everything is
    included; `excludes` win over `includes`. Tier: common practice (core source and spec). Sources:
    `detekt-core/src/main/kotlin/dev/detekt/core/util/ConfigExtensions.kt`;
    `detekt-core/src/main/kotlin/dev/detekt/core/Analyzer.kt` (`Analyzer.analyze`);
    `detekt-utils/src/main/kotlin/dev/detekt/utils/PathFilters.kt` (`PathFilters.isIgnored`);
    `detekt-utils/src/main/kotlin/dev/detekt/utils/PathMatchers.kt` (`pathMatcher`);
    `detekt-utils/src/test/kotlin/dev/detekt/utils/PathFiltersSpec.kt`.
16. **The base path is the root project directory by default.** `DetektBasePlugin` sets
    `basePath.convention(project.rootProjectDirectoryCompat())`; each task receives it as `--base-path` (the
    convention plugin of this build does not set it). So the tested path of a `bottools-core` source file is
    `./bottools-core/src/main/kotlin/...` in every task of every module, whichever module's task runs. The same
    base path is used to print finding locations. Tier: common practice. Sources:
    `detekt-gradle-plugin/src/main/kotlin/dev/detekt/gradle/plugin/DetektBasePlugin.kt`;
    `detekt-gradle-plugin/src/main/kotlin/dev/detekt/gradle/internal/SharedTasks.kt`.
17. **The default config uses the same mechanism.** `TooGenericExceptionCaught` (and many others) ship
    `excludes: ['**/test/**', ...]`, which only works if `**/<segment>/**` matches against the `./`-prefixed relative
    path. `includes` and `excludes` are exempt from the "misspelled property" validation (`.*>.*>includes`,
    `.*>.*>excludes`). Source: `default-detekt-config.yml`;
    `detekt-core/src/main/kotlin/dev/detekt/core/config/validation/ConfigValidation.kt`
    (`DEFAULT_PROPERTY_EXCLUDES`). Tier: common practice.
18. **Two config files merge per key, later file first.** `loadConfiguration` reads each `--config` path and folds
    `reduce { composite, config -> CompositeConfig(config, composite) }`, so a later file wins on any key it sets
    and earlier files fill the rest; the Gradle plugin joins the `config` file collection with the platform path
    separator. In the Gradle plugin each task's `config` has the extension's `config` as its convention, so a module
    that adds `detekt { config.from(file) }` extends the list for its tasks only. Tier: common practice (core and
    plugin source). Sources: `ProcessingSpecSettingsBridge.kt` (`loadConfiguration`);
    `detekt-gradle-plugin/src/main/kotlin/dev/detekt/gradle/invoke/CliArgument.kt` (`ConfigArgument`);
    `SharedTasks.kt`.

### 3.5 Console text and failure (question 5)

19. **Line format.** The console reports the build loads are the ones not in the default
    `console-reports.exclude` list (`ProjectStatisticsReport`, `ComplexityReport`, `NotificationReport`,
    `IssuesReport`, `FileBasedIssuesReport`), which leaves `LiteIssuesReport`, whose line is
    `"<e|w|i>: <basePath.resolve(path)>:<line>:<col> <message> [<ruleInstance.id>]"`. The first character is `e` for
    severity `Error`. `ruleInstance.id` is the rule's name only (`ForbiddenMethodCall`, `ForbiddenImport`), not the
    rule-set-qualified name. If `IssuesReport` were enabled instead, the line would be
    `e: ForbiddenImport - [<message truncated at 80 characters + "(...)">] at <path>:<line>:<col>`. Either way one
    line holds the rule id and the file path, which is what the existing `reportsRuleIn` helper tests. Tier: common
    practice (core source). Sources: `detekt-core/src/main/kotlin/dev/detekt/core/reporting/console/LiteIssuesReport.kt`;
    `detekt-core/src/main/kotlin/dev/detekt/core/reporting/Reporting.kt`; `default-detekt-config.yml`
    (`console-reports`).
20. **Messages.** `ForbiddenMethodCall`: ``The method `<value as written, e.g. kotlin.mapCatching>` has been
    forbidden: <reason>``, or ``... has been forbidden in the detekt config.`` with no reason (the
    `NameOnly` matcher prints the value verbatim; `WithParameters` prints `name(params)`). `ForbiddenImport`:
    ``The import `<resolved import, e.g. java.time.Instant>` has been forbidden: <reason>`` or
    ``... has been forbidden in the detekt config.``. Note the import message names the import as resolved (the
    alias is not shown), and for a star-import match names `java.time`. Spec assertions confirm both formats
    (`ForbiddenMethodCallSpec`: ``The method `kotlin.io.print` has been forbidden: print does not allow you to configure the output stream. Use a logger instead.``; `ForbiddenImportSpec`:
    ``The import `kotlin.jvm.JvmField` has been forbidden: I'm just joking!``). Location is the call expression
    (method) or the import directive (column 1 of the import line). Tier: common practice.
21. **A single finding fails the task.** Rule severity defaults to `Error` (`Config.computeSeverity`), the Gradle
    plugin defaults `failOnSeverity` to `Error` (`DEFAULT_FAIL_ON_SEVERITY = FailOnSeverity.Error`), and the failure
    policy fails when `issues.count { severity at least minSeverity && !suppressed } > 0`, with the message
    "Analysis failed with N issues." alpha.6 has no `maxIssues` setting. Tier: common practice. Sources:
    `RuleDescriptor.kt` (`computeSeverity`); `detekt-core/src/main/kotlin/dev/detekt/core/config/FailurePolicies.kt`;
    `DetektBasePlugin.kt`.
22. **A misspelled key fails fast.** With config validation on (default), a property not present in the default
    config and not on the exclusion list (for example `imports` instead of `forbiddenImports`, or `method`
    instead of `methods`) raises `InvalidConfig` before analysis. Tier: common practice. Source:
    `ConfigValidation.kt`, `DefaultPropertiesConfigValidator.kt`.

### 3.6 Changes since alpha.1 and open issues (question 6)

23. **`ForbiddenImport` options changed at alpha.2** (PR 8747, listed under "Breaking Changes"): alpha.1 had
    `imports: []` and a regex `forbiddenPatterns: ''`; alpha.6 has `forbiddenImports: []` (glob) and
    `allowedImports: []`; regex support was removed. Between alpha.1 and alpha.6 the rule's matching code did not
    change otherwise. Sources: release notes
    `https://github.com/detekt/detekt/releases/tag/v2.0.0-alpha.2`; `default-detekt-config.yml` at
    `v2.0.0-alpha.1` versus alpha.6.
24. **`ForbiddenMethodCall` already required the Analysis API at alpha.1.** Between alpha.1 and alpha.6 it gained
    property getter/setter matching (`FunctionMatcher.match(propertySymbol, symbol)`), compound-assignment handling
    and the `kotlin.Function{N}` documentation (PR 8964); the name-only matching of top-level functions is
    unchanged. Source: diff of `ForbiddenMethodCall.kt` and `FunctionMatcher.kt` between `v2.0.0-alpha.1` and
    `v2.0.0-alpha.6`.
25. **After alpha.6.** alpha.7 (2026-11-29): star imports are matched with their star (PR 9673; the pattern
    `java.time.*` would then also match `import java.time.*`, and the entry `java.time` would no longer), "Support
    function types with receiver in ForbiddenMethodCall signatures" (PR 9897), and a new `standard-library` rule set
    to which some rules were moved. The release notes do not say that `ForbiddenMethodCall` or `ForbiddenImport`
    moved. Sources: `https://github.com/detekt/detekt/releases/tag/v2.0.0-alpha.7`;
    `https://github.com/detekt/detekt/pull/9673`.
26. **Open issues of interest.** 4324 "Add Rules related to usage of `kotlin.Result`" (open) argues that
    `runCatching` plus `getOrNull` and friends can swallow exceptions; no rule for `mapCatching` /
    `recoverCatching` exists in alpha.6. 5961 "Rules that require type resolution are not applied to KMP
    `commonMain`" is open but concerns multiplatform source sets; this build is JVM. No open issue was found about
    top-level extension or standard-library functions failing to match in `ForbiddenMethodCall`.

## 4. How comparable projects do it

- **detekt itself** tests the matching of standard-library functions of package `kotlin` by name and signature
  (`ForbiddenMethodCallSpec`, nested class `Should distinguish between runCatching - #4448`, at
  `v2.0.0-alpha.6`), and ships its own default list as `value` / `reason` pairs (`kotlin.io.print`,
  `kotlin.system.measureTimeMillis`). That is the idiom for banning a standard-library call: a plain fully
  qualified name plus a `reason`, resolved through type resolution.
- **detekt projects in the wild** configure `methods` as a YAML list of `value` / `reason` maps under `style:`;
  the format with reasons has been the only list format since detekt 1.22 (comma-separated strings were removed).
  Single source: a web search found configuration examples (for example a mockk `spyk` ban) but no public
  configuration banning `kotlin.runCatching` / `mapCatching` through `ForbiddenMethodCall`; this guard therefore has
  no precedent to copy and rests on the rule's tests.
- **Konsist and ArchUnit** assert on declarations and imports from the sources or bytecode. Konsist reads the PSI, so
  it can express an import ban over a module's files (`files.assertTrue { it.imports ... }`) but not a resolved
  call; ArchUnit works on bytecode, where an `inline` call is expanded into the caller, which would make a call ban
  awkward there. Not verified against their documentation in this research (see
  Gaps); the reason to prefer detekt is not their weakness but that this build already runs a type-resolving detekt
  task per compilation and a shared config.
- **Conventions of this build** that the guards follow: one shared root config containing only overrides on top of
  detekt's defaults (`buildUponDefaultConfig`); a nested TestKit build per behavior that reads detekt's console
  output, with the plain `detekt` task and the type-resolving task asserted separately.

## 5. Pitfalls and regrets

- **The list replaces the defaults.** Setting `methods:` silently drops `println`, `print`, the `BigDecimal`
  constructors and `measureTimeMillis`. Today those are inactive anyway (the rule is `active: false` by default and
  no default `excludes` exist), so replacing is harmless, but the config should say so in a comment. This is the
  documented, long-open complaint of issue 6053.
- **The plain `detekt` task cannot enforce guard 1.** It reports success while skipping the rule; only `detektMain` /
  `detektTest` / `detektTestFixtures` run it. A nested test must seed the violation and run a type-resolving task
  (as the existing `SuspendFunSwallowedCancellation` test does) and may also assert that the plain task passes.
- **A rule that cannot resolve silently reports nothing.** If a task's classpath lacks the standard library or a
  dependency, `resolveToCall()` fails and the call is skipped without a finding. Keep the existing assertion that no
  detekt output holds `compiler errors found during analysis`; a test that only asserts "no finding" would pass
  vacuously.
- **Star imports fail open at alpha.6.** A `forbiddenImports` entry `java.time.*` does not match `import java.time.*`.
  Do not "fix" it by adding `java.time` as an entry: that behaviour changes in alpha.7. `WildcardImport` covers the
  case now and, being a separate rule, keeps covering it after the upgrade.
- **Fully qualified names evade `ForbiddenImport`.** `java.time.Instant.now()` and `val x: java.time.Instant` contain
  no import directive. A typealias declared elsewhere (for example in another module) that points at the type is
  also not seen. This is a limit of the guard, not a configuration error.
- **`includes` couples the guard to a directory name.** `**/bottools-core/**` matches any path with a
  `bottools-core` segment under the base path (for example `./bottools-core/...` and a hypothetical
  `./x/bottools-core/...`). Renaming the module or changing `detekt.basePath` silently disables or shifts the
  guard; a nested test that seeds the same import in `bottools-core` and in a sibling module is the protection.
- **The test copy of the config can drift from the real file.** The sample projects write their own
  `config/detekt/detekt.yml`; a nested test that proves a guard against a hand-copied config proves the copy, not
  the repository file. The nested test should write the repository's actual `config/detekt/detekt.yml` content
  (or the sample's default config must be generated from it).
- **Suppression.** `@Suppress("ForbiddenMethodCall")` and `@Suppress("ForbiddenImport")` silence findings; a
  guard that must not be bypassed needs a review convention or a test that greps for the suppression names.
- **Alpha status.** detekt 2.0.0-alpha.x releases rename keys between alphas (alpha.2 renamed this rule's options;
  alpha.7 moved rules into a new rule set). Any upgrade needs the guard's nested tests re-run, which is also what
  verifies them.

## 6. Recommendation for this repo

Use detekt for both guards, in the shared `config/detekt/detekt.yml`, with the module scoping for guard 2 expressed
as a rule-level path filter, and prove each guard with its own nested build next to
`DetektSuspendFunSwallowedCancellationIntegrationTest`.

Exact YAML, appended to the existing file (the `coroutines:` block stays):

```yaml
style:
  # methods replaces detekt's five defaults (print, println, BigDecimal constructors, measureTimeMillis):
  # this list is everything the rule bans in this build.
  ForbiddenMethodCall:
    active: true
    methods:
      - value: 'kotlin.mapCatching'
        reason: '<why: wraps its lambda in runCatching and swallows the caller''s cancellation; what to use instead>'
      - value: 'kotlin.recoverCatching'
        reason: '<why: wraps its lambda in runCatching and swallows the caller''s cancellation; what to use instead>'
  # Only bottools-core's sources: the pattern is matched against the file path relative to the root project
  # directory, written ./bottools-core/src/<set>/kotlin/... .
  ForbiddenImport:
    active: true
    includes: ['**/bottools-core/**']
    forbiddenImports:
      - value: 'java.time.Instant'
        reason: '<use the kotlin.time type of the same name>'
      - value: 'java.time.Clock'
        reason: '<use the kotlin.time type of the same name>'
      - value: 'java.time.Duration'
        reason: '<use the kotlin.time type of the same name>'
```

Notes on the choices:

- **Value form: the plain name.** `kotlin.mapCatching` and `kotlin.recoverCatching` match every call of the one
  declaration of each in package `kotlin`, including through an implicit receiver or an alias import, with no
  dependency on parameter-type spelling (which changes in alpha.7 for function types with a receiver). The
  signature form (`kotlin.mapCatching(kotlin.Result, kotlin.Function1)`) adds no precision here.
- **No `excludes`, no `includes` on `ForbiddenMethodCall`.** Every source set of every module is analysed by the
  per-compilation tasks; the default `**/test/**` style excludes are absent for these rules (confirmed in the
  default config), so test and fixture sources are covered.
- **Scoping by `includes`, not by a second config file.** It keeps one shared config, needs no per-module build
  script line, and is the same mechanism the default config uses for `**/test/**`. A second file
  (`detekt { config.from(...) }` in `bottools-core/build.gradle.kts`) is sound, because later files win per key, but it
  splits the guard from the rest of the config and relies on a build-script line that a test must also protect.
  Applying guard 2 to every module is not acceptable: the requirement scopes it to core. A test over the sources is
  the fallback only if detekt were unavailable; it would see names, not resolved calls, so it would flag a
  same-named function of another package and miss an aliased import.
- **Star imports.** Do not add a `java.time` or `java.time.*` entry. Rely on the default `WildcardImport` rule, and
  add one nested-build case showing that `import java.time.*` in `bottools-core` fails `check` (rule id
  `WildcardImport`).

What a nested test asserts (all strings from the sources cited above; Windows or Linux path separators do not matter
for these):

- Run `apiDump` (as the existing test does), then `check`. For guard 1, seed
  `internal fun f(): Result<Int> = Result.success(1).mapCatching { it + 1 }` (and one with `recoverCatching`) in a
  module's `src/main/kotlin`, and again in `src/test/kotlin` (and `src/testFixtures/kotlin` once that compilation
  exists). Expect `:detektMain` (resp. `:detektTest`, `:detektTestFixtures`) `FAILED` and a console line containing
  both ``The method `kotlin.mapCatching` has been forbidden:`` (or `...kotlin.recoverCatching...`) and the fixture's
  file name and `[ForbiddenMethodCall]`, i.e. the existing `reportsRuleIn` shape with
  `RULE = "ForbiddenMethodCall"`. The plain task: `:detekt` `SUCCESS` and no line with the rule id and the file.
- For guard 2, a sample of modules `bottools-core` and one sibling, each with `import java.time.Instant`, `Clock`,
  `Duration` (one fixture file each, plus an aliased import and an allowed import such as `java.time.OffsetDateTime`).
  Expect findings for `bottools-core`'s files with ``The import `java.time.Instant` has been forbidden:`` and
  `[ForbiddenImport]`; none for the sibling's files; none for the `OffsetDateTime` file. The rule runs in the plain
  `detekt` task as well as in `detektMain`, so the same finding line can appear twice in one build; assert with
  `any`, not with a count. (The plain task covers `src/main` and `src/test` only; test fixtures are covered by
  `detektTestFixtures`.)
- `:bottools-core:detektMain` `FAILED` on one finding, with detekt's own "Analysis failed with 1 issues." following
  the report; no `maxIssues` change is needed.
- Keep the existing "no `compiler errors found during analysis`" assertion, and a control that a compliant fixture
  (`map { }`, or an unrelated `java.time.OffsetDateTime` import) passes.

## 7. Load-bearing claims

1. `ForbiddenMethodCall` needs the Analysis API and is not run without type resolution.
   Quote: "`AnalysisMode.light -> rule !is RequiresAnalysisApi`" (`RuleDescriptor.getRules`), and
   "The core will only run your [Rule] if it is running in FullAnalysis mode." (`RequiresAnalysisApi` KDoc).
   Source: `https://github.com/detekt/detekt/blob/v2.0.0-alpha.6/detekt-core/src/main/kotlin/dev/detekt/core/RuleDescriptor.kt` and
   `https://github.com/detekt/detekt/blob/v2.0.0-alpha.6/detekt-api/src/main/kotlin/dev/detekt/api/RequiresAnalysisApi.kt`. Version: v2.0.0-alpha.6.
2. A rule skipped for lack of type resolution is only logged, in debug output.
   Quote: "`log { \"The rule '$ruleId' requires type resolution but it was run without it.\" }`", where
   `log = settings::debug`.
   Source: `https://github.com/detekt/detekt/blob/v2.0.0-alpha.6/detekt-core/src/main/kotlin/dev/detekt/core/RuleDescriptor.kt` and `.../tooling/Lifecycle.kt`. Version: v2.0.0-alpha.6.
3. The Gradle plugin runs in light mode when the classpath is empty and in full mode otherwise.
   Quote: "`listOf(CLASSPATH_PARAMETER, ..., ANALYSIS_MODE, \"full\")` ... `else { listOf(ANALYSIS_MODE, \"light\") }`".
   Source: `https://github.com/detekt/detekt/blob/v2.0.0-alpha.6/detekt-gradle-plugin/src/main/kotlin/dev/detekt/gradle/invoke/CliArgument.kt`. Version: v2.0.0-alpha.6.
4. A plain name value matches the callable's fully qualified name.
   Quote: "`override fun match(symbol: KaCallableSymbol): Boolean = symbol.asFqNameString() == fullyQualifiedName`"
   with "`callableId?.run { asSingleFqName().asString() }`".
   Source: `https://github.com/detekt/detekt/blob/v2.0.0-alpha.6/detekt-psi-utils/src/main/kotlin/dev/detekt/psi/FunctionMatcher.kt`. Version: v2.0.0-alpha.6.
5. Detekt's own test forbids the stdlib `inline` generic `kotlin.runCatching` overloads by name and signature.
   Quote: "`TestConfig(METHODS to listOf(\"kotlin.runCatching(T, (T) -> R)\"))`" (test class
   "Should distinguish between runCatching - #4448").
   Source: `https://github.com/detekt/detekt/blob/v2.0.0-alpha.6/detekt-rules-style/src/test/kotlin/dev/detekt/rules/style/ForbiddenMethodCallSpec.kt`. Version: v2.0.0-alpha.6.
6. The receiver is the first parameter in the signature form.
   Quote: "If you want to forbid an extension function like `fun String.hello(a: Int)` you should add the receiver
   parameter as the first parameter like this: `hello(kotlin.String, kotlin.Int)`."
   Source: `https://github.com/detekt/detekt/blob/v2.0.0-alpha.6/detekt-rules-style/src/main/kotlin/dev/detekt/rules/style/ForbiddenMethodCall.kt` (`methods` `@Configuration`). Version: v2.0.0-alpha.6.
7. Callable references are checked by `ForbiddenMethodCall`.
   Quote: "`override fun visitCallableReferenceExpression(expression: KtCallableReferenceExpression) { ... check(expression.callableReference) }`"
   and the KDoc's non-compliant "`val myPrintln : () -> Unit = ::println`".
   Source: `https://github.com/detekt/detekt/blob/v2.0.0-alpha.6/detekt-rules-style/src/main/kotlin/dev/detekt/rules/style/ForbiddenMethodCall.kt`. Version: v2.0.0-alpha.6.
8. `mapCatching` and `recoverCatching` are `inline` extension functions on `Result` in package `kotlin`, wrapping `runCatching`.
   Quote: "`public inline fun <R, T> Result<T>.mapCatching(transform: (value: T) -> R): Result<R> { return when { isSuccess -> runCatching { transform(value as T) }`" and "`package kotlin`".
   Source: `https://github.com/JetBrains/kotlin/blob/v2.3.0/libraries/stdlib/src/kotlin/util/Result.kt`. Version: Kotlin v2.3.0 (the 2.5 standard library was not opened; see Gaps).
9. A user list replaces the default list.
   Quote: "`if (lookFirst.valueOrNull<T>(key) != null) { return lookFirst.valueOrDefault(key, default) }`" and the maintainer's
   "Nope, the user will have to provide the new array which will override the existing one".
   Source: `https://github.com/detekt/detekt/blob/v2.0.0-alpha.6/detekt-core/src/main/kotlin/dev/detekt/core/config/CompositeConfig.kt` and `https://github.com/detekt/detekt/issues/6053`. Version: v2.0.0-alpha.6.
10. The user file is the first lookup under `buildUponDefaultConfig`.
    Quote: "`if (configSpec.useDefaultConfig || config === Config.empty) { declaredConfig = CompositeConfig(declaredConfig, getDefaultConfiguration()) }`".
    Source: `https://github.com/detekt/detekt/blob/v2.0.0-alpha.6/detekt-core/src/main/kotlin/dev/detekt/core/tooling/ProcessingSpecSettingsBridge.kt`. Version: v2.0.0-alpha.6.
11. `ForbiddenImport` matches glob patterns, anchored, against the import's fully qualified name; no type resolution.
    Quote: "`list.map { Forbidden(it.value.pathGlobToRegex(), it.reason) }`", "`val import = importDirective.importedFqName?.asString() ?: return`", "`forbiddenImports.find { it.import.matches(import) }`" and, in `GlobToRegex.kt`, "`.replace(\".\", \"\\\\.\")`, `.replace(\"*\", \".*\")`".
    Source: `https://github.com/detekt/detekt/blob/v2.0.0-alpha.6/detekt-rules-style/src/main/kotlin/dev/detekt/rules/style/ForbiddenImport.kt` and `.../detekt-psi-utils/src/main/kotlin/dev/detekt/psi/GlobToRegex.kt`. Version: v2.0.0-alpha.6.
12. At alpha.6 a star import is matched without its star, so a `.*` pattern does not report it.
    Quote: "`KtImportDirective.importedFqName` drops the trailing star, so `import java.util.*` reports its name as `java.util`, which is indistinguishable from `import java.util` and does not match the anchored regex `java\.util\..*`" and "Both cases fail open — no finding is produced."
    Source: `https://github.com/detekt/detekt/issues/9564` (closed 2026-08-30; fix in PR `https://github.com/detekt/detekt/pull/9673`, merged after alpha.6). Version: behaviour of alpha.6, fixed after it.
13. The alias is not part of `importedFqName`; the star is a separate flag.
    Quote: "`return new ImportPath(importFqn, isAllUnder(), alias);`" and "`return getNode().findChildByType(KtTokens.MUL) != null;`".
    Source: `https://github.com/JetBrains/kotlin/blob/v2.3.0/compiler/psi/psi-api/src/org/jetbrains/kotlin/psi/KtImportDirective.java`. Version: Kotlin v2.3.0.
14. `WildcardImport` is active by default.
    Quote: "`WildcardImport:\n    active: true\n    excludeImports:\n      - 'java.util.*'`".
    Source: `https://github.com/detekt/detekt/blob/v2.0.0-alpha.6/detekt-core/src/main/resources/default-detekt-config.yml`. Version: v2.0.0-alpha.6.
15. The default config's two rules and the rules the build relies on, exactly as read from the file in the tag (and identical to the cached `detekt-core-2.0.0-alpha.6.jar`): "`ForbiddenImport:\n    active: false\n    forbiddenImports: []\n    allowedImports: []`" and "`ForbiddenMethodCall:\n    active: false\n    methods:\n      - reason: 'print does not allow you to configure the output stream. Use a logger instead.'\n        value: 'kotlin.io.print'`" (four more entries follow); "`SuspendFunSwallowedCancellation:\n    active: false`"; "`TooGenericExceptionCaught:\n    active: true\n    excludes: ['**/test/**', ...`".
    Source: `https://github.com/detekt/detekt/blob/v2.0.0-alpha.6/detekt-core/src/main/resources/default-detekt-config.yml`. Version: v2.0.0-alpha.6.
16. The filter path is `./` plus the path relative to the base path; patterns are globs.
    Quote: "`isIgnored(Path(\".\", ktFile.absolutePath().relativeTo(basePath).toString()))`" and "`\"regex\" -> throw IllegalArgumentException(USE_GLOB_MSG)` ... `else -> \"glob:$pattern\"`".
    Source: `https://github.com/detekt/detekt/blob/v2.0.0-alpha.6/detekt-core/src/main/kotlin/dev/detekt/core/util/ConfigExtensions.kt` and `.../detekt-utils/src/main/kotlin/dev/detekt/utils/PathMatchers.kt`. Version: v2.0.0-alpha.6.
17. `includes` / `excludes` semantics.
    Quote: "If [includes] and [excludes] are both specified, return false iff [path] matches any [includes] and [path] does not match any [excludes]." (`PathFilters.isIgnored` KDoc; `false` = not ignored).
    Source: `https://github.com/detekt/detekt/blob/v2.0.0-alpha.6/detekt-utils/src/main/kotlin/dev/detekt/utils/PathFilters.kt`. Version: v2.0.0-alpha.6.
18. The base path defaults to the root project directory.
    Quote: "`basePath.convention(project.rootProjectDirectoryCompat())`".
    Source: `https://github.com/detekt/detekt/blob/v2.0.0-alpha.6/detekt-gradle-plugin/src/main/kotlin/dev/detekt/gradle/plugin/DetektBasePlugin.kt`. Version: v2.0.0-alpha.6.
19. Later `--config` files take precedence over earlier ones.
    Quote: "`.reduce { composite, config -> CompositeConfig(config, composite) }`" (`loadConfiguration`; `CompositeConfig(lookFirst, lookSecond)`).
    Source: `https://github.com/detekt/detekt/blob/v2.0.0-alpha.6/detekt-core/src/main/kotlin/dev/detekt/core/tooling/ProcessingSpecSettingsBridge.kt`. Version: v2.0.0-alpha.6.
20. Console line format and truncation.
    Quote: "`append(\"${issue.location.compact(basePath)} ${issue.message} [${issue.ruleInstance.id}]\")`" (`LiteIssuesReport`), "`\"${severity.prefix()}: ${ruleInstance.id} - [${truncatedMessage()}] at ${location.compact(basePath)}\"`" and "`REPORT_MESSAGE_SIZE_LIMIT = 80`" (`Reporting.kt`), and the default "`exclude:\n     - 'ProjectStatisticsReport'\n     - 'ComplexityReport'\n     - 'NotificationReport'\n     - 'IssuesReport'\n     - 'FileBasedIssuesReport'`".
    Source: `https://github.com/detekt/detekt/blob/v2.0.0-alpha.6/detekt-core/src/main/kotlin/dev/detekt/core/reporting/console/LiteIssuesReport.kt`, `.../reporting/Reporting.kt`, `.../default-detekt-config.yml`. Version: v2.0.0-alpha.6.
21. Messages.
    Quote: "`\"The method `${forbiddenMethod.value}` has been forbidden: ${forbiddenMethod.reason}\"`" and "`\"The import `$import` has been forbidden: ${forbidden.reason}\"`".
    Source: `https://github.com/detekt/detekt/blob/v2.0.0-alpha.6/detekt-rules-style/src/main/kotlin/dev/detekt/rules/style/ForbiddenMethodCall.kt` and `.../ForbiddenImport.kt`. Version: v2.0.0-alpha.6.
22. One `Error` finding fails the build by default.
    Quote: "`return Severity.Error`" (`computeSeverity` fallback), "`private val DEFAULT_FAIL_ON_SEVERITY = FailOnSeverity.Error`", and "`FailurePolicyResult.Fail(\"Analysis failed with $issueCount issues.\")`".
    Source: `https://github.com/detekt/detekt/blob/v2.0.0-alpha.6/detekt-core/src/main/kotlin/dev/detekt/core/RuleDescriptor.kt`, `.../detekt-gradle-plugin/.../DetektBasePlugin.kt`, `.../detekt-core/.../config/FailurePolicies.kt`. Version: v2.0.0-alpha.6.
23. alpha.2 changed `ForbiddenImport`'s options; alpha.7 changes star imports and function types with receiver.
    Quote: "Change configuration options for ForbiddenImport rule - [#8747]" (alpha.2, "Breaking Changes"); "Support function types with receiver in ForbiddenMethodCall signatures - [#9897]" (alpha.7); PR 9673 title "Support to forbid star imports".
    Source: `https://github.com/detekt/detekt/releases/tag/v2.0.0-alpha.2`, `https://github.com/detekt/detekt/releases/tag/v2.0.0-alpha.7`, `https://github.com/detekt/detekt/pull/9673`. Version: alpha.2 (2026-01-27), alpha.7 (2026-11-29).

## 8. Gaps

- **Nothing was executed.** All behaviour above is read from the sources and tests at `v2.0.0-alpha.6` (and the
  default-config file, byte-identical to the one in the cached `detekt-core-2.0.0-alpha.6.jar`). No detekt run on
  `kotlin.mapCatching` / `kotlin.recoverCatching` was made; the nested builds
  the plan calls for are the proof. If they fail to report, the fallback value form is the signature form
  `kotlin.mapCatching(kotlin.Result, kotlin.Function1)` (and `kotlin.recoverCatching(kotlin.Result, kotlin.Function1)`).
- **Unbound extension references** (`Result<Int>::mapCatching`) are reported only if the Analysis API resolves the
  reference to the extension's symbol; detekt's specs cover only a bound member reference. Not established.
- **Whether a call reached only through `Result<T>.mapCatching` in an inline lambda of another module, or a call
  through a `typealias`,** is reported was not tested; both resolve to the same symbol in the Analysis API, but this
  is an inference.
- **The `@InlineOnly` status of the two functions** was not checked against how the Analysis API surfaces
  `@InlineOnly` library functions from class files; detekt's spec with the equally `inline` `runCatching` is the
  evidence, not a direct test.
- **Kotlin 2.4/2.5 standard library declarations** were read at Kotlin v2.3.0 only; the build uses Kotlin 2.5.0-RC.
  The signatures are taken to be unchanged in 2.5; the 2.5 standard library was not opened.
- **alpha.6 was built against Kotlin 2.4.10** (its release notes) while the build uses Kotlin 2.5.0-RC with language
  and API version 2.5; whether the Analysis API in alpha.6 resolves `kotlin.mapCatching` from a 2.5 standard library
  without analysis errors is covered by the existing `compiler errors found during analysis` assertion, not by this
  research.
- **Windows path behaviour of the glob** was inferred from the default `**/test/**` excludes working and from
  `PathMatchers` using `FileSystems.getDefault().getPathMatcher("glob:...")`; no Windows run was made.
- **Konsist / ArchUnit** capabilities in section 4 are stated from general knowledge, not checked against their
  documentation in this research; they do not enter the recommendation.
- **Which console reports are active at run time** was derived from the default `console-reports.exclude` list; the
  repository's existing test already relies on a line containing the rule id and the file name, which both
  `LiteIssuesReport` and `IssuesReport` satisfy.
- **The `reason` texts** and the `kotlin.time` replacement names in the YAML are placeholders for the plan to fill;
  the existence and stability of the `kotlin.time` types of the same names was not researched.
