# DokkaAggregationEndToEndTest.kt (stage 5)

## What

One more case: the combined API reference holds the page of a protected member.

## Why

It shows that the setting of the convention reaches the reference that is published, and not only a module's own.

## Where

- **Location:** `build-logic/src/test/kotlin/com/spartanlabs/testing/e2e/bottools/buildlogic/DokkaAggregationEndToEndTest.kt`
- **Integration:** uses the sample project the class already builds. Run by `./gradlew -p build-logic e2eTest`.
- **Impact:** test code only.

## How

```diff
@@ -33,7 +33,8 @@
  * a copy of build-logic's sources ([BuildLogicSource]) and uses the build framework's catalog and with it
  * the repository's plugin versions; each module applies `bottools.published-library`, and only
  * `bottools-core` has source. In it:
- * - the Dokka aggregate holds the page of the module with source, and `verifyDocsAggregate` passes;
+ * - the Dokka aggregate holds the page of the module with source, down to a protected member of a class made to be
+ *   extended, and `verifyDocsAggregate` passes;
  * - with the root script's requests of the framework's two plugins removed, the aggregate still succeeds
  *   under `failOnWarning`, renders no module page, and `verifyDocsAggregate` fails naming the module;
  * - with no module source, `verifyDocsAggregate` fails, as there is nothing to check.
@@ -97,6 +98,13 @@
     }
 
     @Test
+    fun `the aggregate holds the page of a protected member`() {
+        val page = aggregate.resolve("build/dokka/html/bottools-core/sample.core/-greeter/greeting.html")
+
+        assertTrue(Files.isRegularFile(page), "no page of the protected member in the aggregate")
+    }
+
+    @Test
     fun `without the framework's two plugins at the root the aggregate succeeds and the aggregate check fails`() {
         assertEquals(TaskOutcome.SUCCESS, noFrameworkRun.task(":$AGGREGATE")?.outcome, noFrameworkRun.output)
         assertEquals(TaskOutcome.FAILED, noFrameworkRun.task(":$CHECK")?.outcome, noFrameworkRun.output)
@@ -139,9 +147,12 @@
             package sample.core
 
             /** Greets by name. */
-            public class Greeter {
+            public open class Greeter {
                 /** Returns the greeting for [name]. */
-                public fun greet(name: String): String = "Hello, " + name
+                public fun greet(name: String): String = greeting() + name
+
+                /** Returns the words before the name. */
+                protected open fun greeting(): String = "Hello, "
             }
             """.trimIndent() + "\n"
     }
```

- The sample class `Greeter` becomes open and gains a protected function with KDoc.
- The case looks for that function's page as a file in the aggregate.
