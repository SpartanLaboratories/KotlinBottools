# build.gradle.kts (stage 5)

## What

The build of the convention gains Dokka's marker artifact.

## Why

The `dokka { }` block in the convention needs Dokka's types to compile.

## Where

- **Location:** `build-logic/build.gradle.kts`
- **Integration:** a dependency of `build-logic`, beside the framework's and the Maven publish plugin's.
- **Impact:** build only. The version comes from the framework's catalog, so none is written here.

## How

```diff
@@ -14,10 +14,11 @@
     plugin.map { "${it.pluginId}:${it.pluginId}.gradle.plugin:${it.version}" }
 
 dependencies {
-    // Marker artifacts, so that the convention can apply the framework's plugins by id with no version. The Maven
-    // publish plugin's gives the convention the types of its `mavenPublishing` block.
+    // Marker artifacts, so that the convention can apply the framework's plugins by id with no version. The Dokka and
+    // the Maven publish plugin's give the convention the types of its `dokka` and `mavenPublishing` blocks.
     implementation(marker(spartan.plugins.build.jvm.library))
     implementation(marker(spartan.plugins.build.publishing))
+    implementation(marker(spartan.plugins.dokka))
     implementation(marker(spartan.plugins.vanniktech.maven.publish))
 
     // Test - JUnit 5. kotlin-dsl applies java-gradle-plugin, which already adds gradleTestKit() and
```

- The comment above the dependencies now names both blocks that need a marker.
