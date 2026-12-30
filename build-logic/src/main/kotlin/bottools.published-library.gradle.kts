//region 2. Intended Function
import com.vanniktech.maven.publish.JavadocJar
import com.vanniktech.maven.publish.KotlinJvm
import com.vanniktech.maven.publish.SourcesJar
import org.gradle.api.component.AdhocComponentWithVariants
import org.gradle.api.publish.maven.tasks.AbstractPublishToMaven
import org.jetbrains.dokka.gradle.engine.parameters.VisibilityModifier
//endregion

// The convention every BotTools module applies. The organization's JVM build framework makes the module a Kotlin/JVM
// library with its checks, its tests, its API reference and its Maven Central publication. Here stand the values the six
// modules share and the skip that keeps a module's test fixtures out of every publication, with its check. A module states
// its own name and description, in `spartanBuild { pom { … } }`, and what it alone needs.

plugins {
    id("io.github.spartanlaboratories.build.jvm-library")
    id("io.github.spartanlaboratories.build.publishing")
}

spartanBuild {
    javaFloor = 21
    experimentalMarker = BotToolsBuild.EXPERIMENTAL_MARKER
    testSets { packageSuffix = "bottools" }
    repository { url = "https://github.com/SpartanLaboratories/KotlinBottools" }
    pom { inceptionYear = "2026" }
    apiDocs { footer = "&copy; 2026 Spartan Laboratories" }
}

//region publication
// The framework adds a publication of its own only after a module's script has run, and only when no script has made
// one. Made here, with the same jars, the publication already has the fixtures' sources variant when the skip below runs.
mavenPublishing {
    configure(KotlinJvm(javadocJar = JavadocJar.Dokka("dokkaGeneratePublicationHtml"), sourcesJar = SourcesJar.Sources()))
}
//endregion

//region API reference
// A class made to be extended is used through its protected members, so the reference holds them too.
dokka {
    dokkaSourceSets.configureEach { documentedVisibilities(VisibilityModifier.Public, VisibilityModifier.Protected) }
}
//endregion

//region test fixtures
// A module that applies java-test-fixtures publishes none of them. The Java plugin adds the fixtures' two variants to the
// java component, vanniktech adds a third, the fixtures' sources, when the sources jar is on, and each is skipped here by name.
// This callback is registered after configure(KotlinJvm(...)) above, so it runs after vanniktech's own callback on the same
// plugin id, whichever order a module applies the two plugins in: Gradle fails a skip of a variant that is not yet in the
// component. A module has no opt-out; verifyNoPublishedTestFixtures fails on any fixtures variant this skip does not reach.
plugins.withId("java-test-fixtures") {
    val javaComponent = components["java"] as AdhocComponentWithVariants
    val skipped = listOf("testFixturesApiElements", "testFixturesRuntimeElements", "testFixturesSourcesElements")
        .mapNotNull { variant -> configurations.findByName(variant) }
        .onEach { configuration -> javaComponent.withVariantsFromConfiguration(configuration) { skip() } }
    logger.info("bottools: skipped the test-fixtures variants {} in {}", skipped.map { it.name }, path)
}
//endregion

//region check of what is published
val verifyNoPublishedTestFixtures = BotToolsBuild.registerVerifyNoPublishedTestFixtures(project)

// No publication leaves the build, to any repository, before its metadata holds no test fixtures.
tasks.withType<AbstractPublishToMaven>().configureEach { dependsOn(verifyNoPublishedTestFixtures) }
tasks.named("check") {
    dependsOn(verifyNoPublishedTestFixtures)
}
//endregion
