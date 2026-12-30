# RootScriptsAgreementGatingTest.kt (stage 4)

## What

One more case: the detekt configuration switches the rule on, with nothing excluded.

## Why

An `excludes` line added later would weaken the rule without anyone noticing.

## Where

- **Location:** `build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/RootScriptsAgreementGatingTest.kt`
- **Integration:** reads `config/detekt/detekt.yml` itself and starts no build. Run by the `test` task of `build-logic`.
- **Impact:** test code only. The class's KDoc names the rule.

## How

```diff
@@ -31,9 +31,9 @@
  * umbrella, and the modules the root aggregates for Dokka are the feature modules alone; every module applies the
  * published-library plugin; the umbrella pins every feature module strictly and has its pins and its jars checked;
  * the version catalog pins the library versions written out here; the experimental marker the build names exists;
- * and the detekt configuration holds the two source guards, loosens two default rules no further than comment
- * lines and test sources and test fixtures, leaves test fixtures alone in nine rules that test code trips, and
- * the sample projects write it unchanged.
+ * and the detekt configuration holds the two source guards and the rule on the order of declarations, loosens two
+ * default rules no further than comment lines and test sources and test fixtures, leaves test fixtures alone in
+ * nine rules that test code trips, and the sample projects write it unchanged.
  *
  * It reads the files themselves and starts no build. The Gradle scripts are read with their `//` line comments taken
  * out, and the rules of the detekt configuration with its `#` comment lines taken out. The version catalog and the
@@ -206,6 +206,10 @@
         assertEquals(3, reasons(rule).count { it.isNotBlank() }, rule)
         assertFalse(Regex(/*language=RegExp*/ """(?m)^\s+excludes:""").containsMatchIn(rule), rule)
     }
+
+    @Test
+    fun `the detekt configuration switches the rule on the order of declarations on, for every source`() =
+        assertEquals("    active: true", ruleOf(detektConfig, "potential-bugs", "PropertyUsedBeforeDeclaration"))
 
     @Test
     fun `the import guard names a folder that exists`() {
```

- It compares the rule's whole block with `active: true`, so any other line under the rule fails it.
