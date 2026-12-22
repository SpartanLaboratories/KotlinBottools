//region 2. Intended Function
import com.vanniktech.maven.publish.JavadocJar
import com.vanniktech.maven.publish.KotlinJvm
import com.vanniktech.maven.publish.SourcesJar
import org.gradle.api.component.AdhocComponentWithVariants
import org.gradle.api.publish.maven.tasks.AbstractPublishToMaven
//endregion

// The convention every published BotTools module applies on top of `bottools.kotlin-library`: the shared
// group and version, the Maven Central publication with its sources jar and its Dokka javadoc jar, the
// skip that keeps a module's test fixtures out of every publication, the themed API reference, and the
// four checks of what is published, all joined to `check`. A module adds only its own
// `mavenPublishing { pom { name; description } }`.
// A release needs, never committed: the Central credentials mavenCentralUsername and
// mavenCentralPassword, and a signing key - signingInMemoryKey with signingInMemoryKeyId and
// signingInMemoryKeyPassword, or signing.keyId, signing.password and signing.secretKeyRingFile - as
// Gradle properties.

plugins {
    id("bottools.kotlin-library")
    id("org.jetbrains.dokka")
    id("com.vanniktech.maven.publish")
}

group = BotToolsBuild.GROUP
version = BotToolsBuild.VERSION

//region publication
mavenPublishing {
    publishToMavenCentral()
    // With a signing key configured, every publication is signed, a -SNAPSHOT one included; with none, a -SNAPSHOT
    // publication is unsigned.
    signAllPublications()
    coordinates(BotToolsBuild.GROUP, project.name, BotToolsBuild.VERSION)
    // The javadoc jar is the output of this module's own Dokka task, which builds the module's pages. The project site's API
    // reference is the root project's run of the task of the same name, over all the feature modules.
    configure(KotlinJvm(javadocJar = JavadocJar.Dokka(BotToolsBuild.DOKKA_PUBLICATION_TASK), sourcesJar = SourcesJar.Sources()))
    // name and description are set per module.
    pom {
        inceptionYear.set("2026")
        url.set("https://github.com/SpartanLaboratories/KotlinBottools")
        licenses {
            license {
                name.set("The Apache License, Version 2.0")
                url.set("http://www.apache.org/licenses/LICENSE-2.0.txt")
                distribution.set("http://www.apache.org/licenses/LICENSE-2.0.txt")
            }
        }
        developers {
            developer {
                id.set("SpaSinghOut")
                name.set("Spartak Singh")
                url.set("https://github.com/SpaSinghOut")
            }
        }
        scm {
            url.set("https://github.com/SpartanLaboratories/KotlinBottools/")
            connection.set("scm:git:git://github.com/SpartanLaboratories/KotlinBottools.git")
            developerConnection.set("scm:git:ssh://git@github.com/SpartanLaboratories/KotlinBottools.git")
        }
    }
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

//region API documentation
// Each module renders its own pages with its own html plugin configuration, so the theme is applied
// here. The paths resolve against the root project, where docs/ lives. A missing theme file fails the
// Dokka task (NoSuchFileException). failOnWarning and reportUndocumented make a broken KDoc link and an
// undocumented public declaration fail the Dokka tasks.
dokka {
    pluginsConfiguration.html {
        val root = isolated.rootProject.projectDirectory
        customStyleSheets.from(root.file("docs/dokka/styles/dokka-styles.css"))
        customAssets.from(root.file("docs/brand/spartan-laboratories-logo.png"))
        footerMessage.set("&copy; 2026 Spartan Laboratories")
    }
    dokkaPublications.configureEach { failOnWarning.set(true) }
    dokkaSourceSets.configureEach {
        // Dokka analyses the sources with the compiler it embeds and does not read the project's language version. Setting it
        // here keeps the analysis at 2.5, the version the modules compile at, when a later Dokka embeds a newer compiler.
        languageVersion.set("2.5")
        apiVersion.set("2.5")
        reportUndocumented.set(true)
        // "View source" links: each source set's directory is src/<set>/kotlin, in this module's folder on GitHub.
        sourceLink {
            localDirectory.set(file("src/$name/kotlin"))
            remoteUrl("https://github.com/SpartanLaboratories/KotlinBottools/blob/main/${project.name}/src/$name/kotlin")
            remoteLineSuffix.set("#L")
        }
    }
}
//endregion

//region checks of what is published
val verifyJavaFloor = BotToolsBuild.registerVerifyJavaFloor(
    project,
    files(tasks.named<Jar>("jar").flatMap { it.archiveFile }),
    configurations.getByName("runtimeClasspath"),
    // The module's Kotlin files, an input of the task beside the jar, the module metadata and the runtime classpath. The
    // task requires a class in the jar only when there is a source file. The tree is read in each build, not fixed when the
    // task is registered, so a module's first source file changes this input and the check runs again. Any other file in
    // the folder is no source.
    fileTree("src/main/kotlin") { include("**/*.kt") },
)
val verifyNoLoggingBackend = BotToolsBuild.registerVerifyNoLoggingBackend(project, configurations.getByName("runtimeClasspath"))
val verifyReleasableMetadata = BotToolsBuild.registerVerifyReleasableMetadata(project)
val verifyNoPublishedTestFixtures = BotToolsBuild.registerVerifyNoPublishedTestFixtures(project)

// No publication leaves the build, to any repository, before its metadata is verified and holds no test fixtures.
tasks.withType<AbstractPublishToMaven>().configureEach { dependsOn(verifyReleasableMetadata, verifyNoPublishedTestFixtures) }
tasks.named("check") {
    dependsOn(
        BotToolsBuild.DOKKA_PUBLICATION_TASK,
        verifyJavaFloor,
        verifyNoLoggingBackend,
        verifyReleasableMetadata,
        verifyNoPublishedTestFixtures,
    )
}
//endregion
