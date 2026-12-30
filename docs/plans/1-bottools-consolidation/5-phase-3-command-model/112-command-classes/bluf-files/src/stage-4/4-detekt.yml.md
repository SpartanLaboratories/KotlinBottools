# detekt.yml (stage 4)

## What

detekt's `PropertyUsedBeforeDeclaration` is switched on.

## Why

Kotlin sets properties from top to bottom. A command that adds a property declared further down, through a function, compiles and then fails with a `NullPointerException`.

## Where

- **Location:** `config/detekt/detekt.yml`
- **Integration:** read by every module. The rule needs types, so it runs in `detektMain`, `detektTest` and `detektTestFixtures`, all part of `check`; the plain `detekt` task leaves it out.
- **Impact:** every source of every module, tests and test fixtures included. It does not reach a consumer's build.

## How

```diff
@@ -1,9 +1,11 @@
 # Only the overrides live here: buildUponDefaultConfig keeps the rest of detekt's default rule set.
-# The build framework's own configuration switches SuspendFunSwallowedCancellation on. Two more rules are switched on
+# The build framework's own configuration switches SuspendFunSwallowedCancellation on. Three more rules are switched on
 # here, each inactive by default:
 # - ForbiddenMethodCall is a source guard and needs type resolution, which the per-compilation tasks have (detektMain,
 #   detektTest and, in a module with test fixtures, detektTestFixtures); the plain `detekt` task drops it.
 # - ForbiddenImport is a source guard that reads import lines only, so every detekt task runs it.
+# - PropertyUsedBeforeDeclaration needs type resolution too. Kotlin sets the properties of a class from top to bottom,
+#   so one that is read above its declaration has no value yet.
 # Eleven default rules are loosened. Two of them:
 # - InjectDispatcher leaves test sources and test fixtures alone: a test may name the real dispatcher it runs on.
 # - MaxLineLength leaves comment lines alone: a KDoc table row cannot wrap.
@@ -38,6 +40,8 @@
     excludes: ['**/test/**', '**/androidTest/**', '**/commonTest/**', '**/jvmTest/**', '**/androidUnitTest/**', '**/androidInstrumentedTest/**', '**/jsTest/**', '**/iosTest/**', '**/testFixtures/**']
 
 potential-bugs:
+  PropertyUsedBeforeDeclaration:
+    active: true
   UnsafeCallOnNullableType:
     excludes: ['**/test/**', '**/androidTest/**', '**/commonTest/**', '**/jvmTest/**', '**/androidUnitTest/**', '**/androidInstrumentedTest/**', '**/jsTest/**', '**/iosTest/**', '**/testFixtures/**']
 
```

- Nothing is excluded, so there is no list of folders to keep.
- It reports a read above the declaration whether it does harm or not. A reference such as `::city` is not reported.
