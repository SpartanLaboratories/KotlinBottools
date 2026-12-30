# bottools.published-library.gradle.kts (stage 5)

## What

The API reference of every module now documents protected members too.

## Why

Dokka shows public members alone by default. `add`, `settings` and `handle` are protected, so the pages of the bases would leave out how to use them.

## Where

- **Location:** `build-logic/src/main/kotlin/bottools.published-library.gradle.kts`
- **Integration:** the convention every module applies, so a base added in another module later needs no step of its own.
- **Impact:** `bottools-core` gains 14 pages: eight for the command bases and six for members that were protected already. A protected declaration now needs KDoc, as a public one does.

## How

```diff
@@ -4,6 +4,7 @@
 import com.vanniktech.maven.publish.SourcesJar
 import org.gradle.api.component.AdhocComponentWithVariants
 import org.gradle.api.publish.maven.tasks.AbstractPublishToMaven
+import org.jetbrains.dokka.gradle.engine.parameters.VisibilityModifier
 //endregion
 
 // The convention every BotTools module applies. The organization's JVM build framework makes the module a Kotlin/JVM
@@ -33,6 +34,13 @@
 }
 //endregion
 
+//region API reference
+// A class made to be extended is used through its protected members, so the reference holds them too.
+dokka {
+    dokkaSourceSets.configureEach { documentedVisibilities(VisibilityModifier.Public, VisibilityModifier.Protected) }
+}
+//endregion
+
 //region test fixtures
 // A module that applies java-test-fixtures publishes none of them. The Java plugin adds the fixtures' two variants to the
 // java component, vanniktech adds a third, the fixtures' sources, when the sources jar is on, and each is skipped here by name.
```

- `configureEach` covers every source set.
