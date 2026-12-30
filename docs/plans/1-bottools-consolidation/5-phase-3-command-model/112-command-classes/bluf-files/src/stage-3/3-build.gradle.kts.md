# build.gradle.kts (stage 3)

## What

The module's tests now count its ABI dump as an input.

## Why

A test of this stage reads the dump. Without this, Gradle would call the tests up to date after the dump changed, and the guard would not run.

## Where

- **Location:** `bottools-core/build.gradle.kts`
- **Integration:** configures every `Test` task of the module, beside the table of logging events, which is there already.
- **Impact:** build only. No ABI lines.

## How

```diff
@@ -29,13 +29,18 @@
     }
 }
 
-// What two tests meet outside the module: the operator's table of logging events, which is in the root project's docs/,
-// and a variable of the process's own environment.
+// What three tests meet outside the module's classes: the operator's table of logging events, which is in the root
+// project's docs/, the module's own ABI dump, and a variable of the process's own environment.
 tasks.withType<Test>().configureEach {
     val root = isolated.rootProject.projectDirectory
     systemProperty("bottools.root.dir", root.asFile.path)
     inputs.file(root.file("docs/logging-events.md"))
         .withPropertyName("loggingEventsTable")
         .withPathSensitivity(PathSensitivity.RELATIVE)
+    inputs.file(layout.projectDirectory.file("api/bottools-core.api"))
+        .withPropertyName("apiDump")
+        .withPathSensitivity(PathSensitivity.RELATIVE)
+    // A build that also writes the dump writes it first.
+    mustRunAfter("apiDump")
     environment("BOTTOOLS_TEST_TOKEN", "process.token")
 }
```

- The path is relative, so the build cache works across checkouts.
- `mustRunAfter("apiDump")` sets the order only when a build runs both. It does not make the tests write the dump.
