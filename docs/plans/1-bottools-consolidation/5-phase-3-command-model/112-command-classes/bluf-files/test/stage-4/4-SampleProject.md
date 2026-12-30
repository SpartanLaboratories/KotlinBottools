# SampleProject.kt (stage 4)

## What

The sample projects' copy of the detekt configuration gets the same edit.

## Why

The build tests run detekt with this copy. An existing test fails if the two differ.

## Where

- **Location:** `build-logic/src/test/kotlin/com/spartanlabs/testing/support/bottools/buildlogic/SampleProject.kt`
- **Integration:** used by the tests of `build-logic`; compared with `config/detekt/detekt.yml` by `RootScriptsAgreementGatingTest`.
- **Impact:** test support only.

## How

```diff
@@ -253,11 +253,13 @@
         //language=yaml
         internal val DETEKT_CONFIG: String = """
             # Only the overrides live here: buildUponDefaultConfig keeps the rest of detekt's default rule set.
-            # The build framework's own configuration switches SuspendFunSwallowedCancellation on. Two more rules are switched on
+            # The build framework's own configuration switches SuspendFunSwallowedCancellation on. Three more rules are switched on
             # here, each inactive by default:
             # - ForbiddenMethodCall is a source guard and needs type resolution, which the per-compilation tasks have (detektMain,
             #   detektTest and, in a module with test fixtures, detektTestFixtures); the plain `detekt` task drops it.
             # - ForbiddenImport is a source guard that reads import lines only, so every detekt task runs it.
+            # - PropertyUsedBeforeDeclaration needs type resolution too. Kotlin sets the properties of a class from top to bottom,
+            #   so one that is read above its declaration has no value yet.
             # Eleven default rules are loosened. Two of them:
             # - InjectDispatcher leaves test sources and test fixtures alone: a test may name the real dispatcher it runs on.
             # - MaxLineLength leaves comment lines alone: a KDoc table row cannot wrap.
@@ -292,6 +294,8 @@
                 excludes: ['**/test/**', '**/androidTest/**', '**/commonTest/**', '**/jvmTest/**', '**/androidUnitTest/**', '**/androidInstrumentedTest/**', '**/jsTest/**', '**/iosTest/**', '**/testFixtures/**']
 
             potential-bugs:
+              PropertyUsedBeforeDeclaration:
+                active: true
               UnsafeCallOnNullableType:
                 excludes: ['**/test/**', '**/androidTest/**', '**/commonTest/**', '**/jvmTest/**', '**/androidUnitTest/**', '**/androidInstrumentedTest/**', '**/jsTest/**', '**/iosTest/**', '**/testFixtures/**']
 
```

- The text is that of `detekt.yml`, line for line.
