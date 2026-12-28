/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/KotlinBottools",
  "issue": 89,
  "slug": "89-library-on-the-framework",
  "folder": "docs/plans/89-library-on-the-framework",
  "kind": "issue",
  "title": "The library's build on the framework",
  "issueTitle": "Move the build onto the organization's JVM build framework (SpartanLabsBuildFramework 1.0.0)",
  "function": "The library's six modules build on conventions of the repository's own, in `build-logic`. The organization's build framework, SpartanLabsBuildFramework, now gives the same conventions as published plugins, so every change to them is made twice. This run moves the modules onto those plugins, with the released Kotlin 2.5.0 they bring, takes the `@SupportedExtension` marker from `markers-core`, and has `release.yml` call the organization's shared release workflow. What the framework does not give stays here: the skip that keeps test fixtures out of publication, and the check of the root's API reference. It closes #79 and #102 with #89.",
  "status": "built",
  "sized": "2026-12-27T19:37:13Z",
  "parent": null,
  "fixOf": null,
  "branch": "feat/issue-89-library-on-the-framework",
  "baseline": {
    "ref": "main",
    "sha": "576a1bd",
    "date": "2026-12-27"
  },
  "asBuilt": {
    "sha": "92bb51decd1e8f04283b8542684d6207888ef5f5",
    "merge": "92bb51decd1e8f04283b8542684d6207888ef5f5",
    "pr": 106,
    "date": "2026-12-28",
    "at": "2026-12-28T00:38:42Z",
    "landedWith": [
      79,
      102
    ],
    "footprint": {
      "computed": {
        "base": "576a1bd",
        "merge": "92bb51d",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 123,
        "add": 23866,
        "del": 7816,
        "byKind": {
          "code": {
            "files": 5,
            "add": 12,
            "del": 31
          },
          "tests": {
            "files": 57,
            "add": 502,
            "del": 5139
          },
          "dump": {
            "files": 1,
            "add": 0,
            "del": 3
          },
          "build": {
            "files": 25,
            "add": 152,
            "del": 1553
          },
          "documents": {
            "files": 10,
            "add": 1879,
            "del": 98
          },
          "boards": {
            "files": 25,
            "add": 21321,
            "del": 992
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 32,
          "add": 23091,
          "del": 1000,
          "kinds": {
            "documents": 1778,
            "boards": 22313
          },
          "system": null,
          "systems": 1,
          "children": [
            {
              "path": "docs/plans/",
              "files": 18,
              "add": 22670,
              "del": 759,
              "kinds": {
                "documents": 1772,
                "boards": 21657
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/89-library-on-the-framework/",
                  "files": 6,
                  "add": 18619,
                  "del": 0,
                  "kinds": {
                    "documents": 1728,
                    "boards": 16891
                  },
                  "system": null
                },
                {
                  "path": "docs/plans/1-bottools-consolidation/",
                  "files": 5,
                  "add": 3141,
                  "del": 544,
                  "kinds": {
                    "documents": 26,
                    "boards": 3659
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-bottools-consolidation/3-phase-1-build-skeleton/",
                      "files": 4,
                      "add": 3136,
                      "del": 544,
                      "kinds": {
                        "documents": 21,
                        "boards": 3659
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/",
                      "files": 1,
                      "add": 5,
                      "del": 0,
                      "kinds": {
                        "documents": 5
                      },
                      "system": null
                    }
                  ]
                },
                {
                  "path": "docs/plans/94-bottools-and-magicbot/",
                  "files": 4,
                  "add": 163,
                  "del": 56,
                  "kinds": {
                    "documents": 18,
                    "boards": 201
                  },
                  "system": null
                }
              ]
            },
            {
              "path": "docs/dashboards/",
              "files": 13,
              "add": 418,
              "del": 238,
              "kinds": {
                "boards": 656
              },
              "system": null,
              "children": [
                {
                  "path": "docs/dashboards/logging-events/",
                  "files": 4,
                  "add": 178,
                  "del": 56,
                  "kinds": {
                    "boards": 234
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/text-codecs/",
                  "files": 4,
                  "add": 98,
                  "del": 52,
                  "kinds": {
                    "boards": 150
                  },
                  "system": null
                }
              ]
            },
            {
              "path": "docs/dokka/",
              "files": 1,
              "add": 3,
              "del": 3,
              "kinds": {
                "documents": 6
              },
              "system": "build-and-ci-skeleton",
              "children": [
                {
                  "path": "docs/dokka/styles/",
                  "files": 1,
                  "add": 3,
                  "del": 3,
                  "kinds": {
                    "documents": 6
                  },
                  "system": "build-and-ci-skeleton"
                }
              ]
            }
          ]
        },
        {
          "path": "build-logic/",
          "files": 61,
          "add": 491,
          "del": 6480,
          "kinds": {
            "tests": 5458,
            "build": 1513
          },
          "system": "build-and-ci-skeleton",
          "children": [
            {
              "path": "build-logic/src/",
              "files": 59,
              "add": 462,
              "del": 6454,
              "kinds": {
                "tests": 5458,
                "build": 1458
              },
              "system": "build-and-ci-skeleton",
              "children": [
                {
                  "path": "build-logic/src/test/",
                  "files": 47,
                  "add": 439,
                  "del": 5019,
                  "kinds": {
                    "tests": 5458
                  },
                  "system": "build-and-ci-skeleton",
                  "children": [
                    {
                      "path": "build-logic/src/test/kotlin/",
                      "files": 47,
                      "add": 439,
                      "del": 5019,
                      "kinds": {
                        "tests": 5458
                      },
                      "system": "build-and-ci-skeleton"
                    }
                  ]
                },
                {
                  "path": "build-logic/src/main/",
                  "files": 12,
                  "add": 23,
                  "del": 1435,
                  "kinds": {
                    "build": 1458
                  },
                  "system": "build-and-ci-skeleton",
                  "children": [
                    {
                      "path": "build-logic/src/main/kotlin/",
                      "files": 12,
                      "add": 23,
                      "del": 1435,
                      "kinds": {
                        "build": 1458
                      },
                      "system": "build-and-ci-skeleton"
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "path": "bottools-core/",
          "files": 16,
          "add": 75,
          "del": 152,
          "kinds": {
            "code": 27,
            "tests": 183,
            "dump": 3,
            "build": 14
          },
          "system": null,
          "systems": 2,
          "children": [
            {
              "path": "bottools-core/src/",
              "files": 14,
              "add": 67,
              "del": 143,
              "kinds": {
                "code": 27,
                "tests": 183
              },
              "system": null,
              "systems": 2,
              "children": [
                {
                  "path": "bottools-core/src/test/",
                  "files": 10,
                  "add": 63,
                  "del": 120,
                  "kinds": {
                    "tests": 183
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "bottools-core/src/test/kotlin/",
                      "files": 10,
                      "add": 63,
                      "del": 120,
                      "kinds": {
                        "tests": 183
                      },
                      "system": null
                    }
                  ]
                },
                {
                  "path": "bottools-core/src/main/",
                  "files": 4,
                  "add": 4,
                  "del": 23,
                  "kinds": {
                    "code": 27
                  },
                  "system": null,
                  "systems": 2,
                  "children": [
                    {
                      "path": "bottools-core/src/main/kotlin/",
                      "files": 4,
                      "add": 4,
                      "del": 23,
                      "kinds": {
                        "code": 27
                      },
                      "system": null,
                      "systems": 2
                    }
                  ]
                }
              ]
            },
            {
              "path": "bottools-core/api/",
              "files": 1,
              "add": 0,
              "del": 3,
              "kinds": {
                "dump": 3
              },
              "system": null
            }
          ]
        },
        {
          "path": ".github/",
          "files": 1,
          "add": 42,
          "del": 33,
          "kinds": {
            "build": 75
          },
          "system": "build-and-ci-skeleton",
          "children": [
            {
              "path": ".github/workflows/",
              "files": 1,
              "add": 42,
              "del": 33,
              "kinds": {
                "build": 75
              },
              "system": "build-and-ci-skeleton"
            }
          ]
        },
        {
          "path": "bottools/",
          "files": 1,
          "add": 11,
          "del": 25,
          "kinds": {
            "build": 36
          },
          "system": null
        },
        {
          "path": "config/",
          "files": 1,
          "add": 8,
          "del": 8,
          "kinds": {
            "code": 16
          },
          "system": "build-and-ci-skeleton",
          "children": [
            {
              "path": "config/detekt/",
              "files": 1,
              "add": 8,
              "del": 8,
              "kinds": {
                "code": 16
              },
              "system": "build-and-ci-skeleton"
            }
          ]
        },
        {
          "path": "bottools-data-sqlite/",
          "files": 1,
          "add": 4,
          "del": 3,
          "kinds": {
            "build": 7
          },
          "system": null
        },
        {
          "path": "bottools-stats/",
          "files": 1,
          "add": 4,
          "del": 3,
          "kinds": {
            "build": 7
          },
          "system": null
        },
        {
          "path": "bottools-http/",
          "files": 1,
          "add": 3,
          "del": 3,
          "kinds": {
            "build": 6
          },
          "system": null
        },
        {
          "path": "bottools-plugins/",
          "files": 1,
          "add": 3,
          "del": 3,
          "kinds": {
            "build": 6
          },
          "system": null
        },
        {
          "path": "gradle/",
          "files": 1,
          "add": 2,
          "del": 0,
          "kinds": {
            "build": 2
          },
          "system": "build-and-ci-skeleton"
        }
      ],
      "largest": [
        {
          "path": "docs/plans/89-library-on-the-framework/dashboard.html",
          "add": 9444,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/89-library-on-the-framework/plan.js",
          "add": 3725,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/89-library-on-the-framework/plan.json",
          "add": 3722,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/89-library-on-the-framework/plan.md",
          "add": 1331,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/3-phase-1-build-skeleton/29-dokka-and-project-site/83-site-headers/dashboard.html",
          "add": 1039,
          "del": 182,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/3-phase-1-build-skeleton/29-dokka-and-project-site/83-site-headers/plan.js",
          "add": 1038,
          "del": 181,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-bottools-consolidation/3-phase-1-build-skeleton/29-dokka-and-project-site/83-site-headers/plan.json",
          "add": 1038,
          "del": 181,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 249,
          "del": 53,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 249,
          "del": 53,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 249,
          "del": 53,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/bottools/buildlogic/VerifyJavaFloorComponentTest.kt",
          "add": 0,
          "del": 269,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/bottools/buildlogic/VerifyReleasableMetadataComponentTest.kt",
          "add": 0,
          "del": 267,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/bottools/buildlogic/ReleasableMetadataScanComponentTest.kt",
          "add": 0,
          "del": 255,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/bottools/buildlogic/LoggingBackendScanComponentTest.kt",
          "add": 0,
          "del": 242,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/main/kotlin/BotToolsBuild.kt",
          "add": 2,
          "del": 239,
          "bin": false,
          "kind": "build",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/buildlogic/UmbrellaJarScanDeterministicTest.kt",
          "add": 0,
          "del": 241,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/ReleasableMetadataIntegrationTest.kt",
          "add": 0,
          "del": 238,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/bottools/buildlogic/VerifyUmbrellaJarsComponentTest.kt",
          "add": 0,
          "del": 227,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/bottools/buildlogic/JavaFloorScanComponentTest.kt",
          "add": 0,
          "del": 222,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "docs/plans/89-library-on-the-framework/consequences.md",
          "add": 221,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DokkaConventionIntegrationTest.kt",
          "add": 0,
          "del": 218,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/support/bottools/buildlogic/SampleProject.kt",
          "add": 66,
          "del": 151,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/KotlinLibraryConventionIntegrationTest.kt",
          "add": 0,
          "del": 213,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/bottools/buildlogic/UmbrellaJarScanComponentTest.kt",
          "add": 0,
          "del": 197,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/UmbrellaJarsIntegrationTest.kt",
          "add": 0,
          "del": 193,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/ApiValidationIntegrationTest.kt",
          "add": 0,
          "del": 187,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/bottools/buildlogic/VerifyNoLoggingBackendComponentTest.kt",
          "add": 0,
          "del": 183,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "docs/plans/89-library-on-the-framework/final-implementation.md",
          "add": 176,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/TestSetSelectionIntegrationTest.kt",
          "add": 0,
          "del": 168,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/VerifyNoLoggingBackendRegistrationIntegrationTest.kt",
          "add": 0,
          "del": 160,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/main/kotlin/JavaFloorScan.kt",
          "add": 0,
          "del": 148,
          "bin": false,
          "kind": "build",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/main/kotlin/ReleasableMetadataScan.kt",
          "add": 0,
          "del": 148,
          "bin": false,
          "kind": "build",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/JavaFloorCheckIntegrationTest.kt",
          "add": 0,
          "del": 145,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/LoggingBackendCheckIntegrationTest.kt",
          "add": 0,
          "del": 137,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 71,
          "del": 65,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/e2e/bottools/buildlogic/PublishToMavenLocalEndToEndTest.kt",
          "add": 51,
          "del": 83,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/bottools/buildlogic/TestReportsComponentTest.kt",
          "add": 0,
          "del": 120,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/main/kotlin/VerifyJavaFloor.kt",
          "add": 0,
          "del": 119,
          "bin": false,
          "kind": "build",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/bottools/buildlogic/BotToolsBuildComponentTest.kt",
          "add": 0,
          "del": 119,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/main/kotlin/bottools.published-library.gradle.kts",
          "add": 21,
          "del": 97,
          "bin": false,
          "kind": "build",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "docs/dashboards/logging-events/index.html",
          "add": 89,
          "del": 28,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-logic/src/main/kotlin/UmbrellaJarScan.kt",
          "add": 0,
          "del": 116,
          "bin": false,
          "kind": "build",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/main/kotlin/LoggingBackendScan.kt",
          "add": 0,
          "del": 113,
          "bin": false,
          "kind": "build",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/RootScriptsAgreementGatingTest.kt",
          "add": 73,
          "del": 40,
          "bin": false,
          "kind": "tests",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "build-logic/src/main/kotlin/VerifyReleasableMetadata.kt",
          "add": 0,
          "del": 103,
          "bin": false,
          "kind": "build",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "docs/dashboards/content.json",
          "add": 52,
          "del": 48,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/logging-events/content.json",
          "add": 80,
          "del": 19,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-logic/src/main/kotlin/VerifyNoLoggingBackend.kt",
          "add": 0,
          "del": 96,
          "bin": false,
          "kind": "build",
          "system": "build-and-ci-skeleton"
        },
        {
          "path": "CONTRIBUTING.md",
          "add": 53,
          "del": 41,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-logic/src/main/kotlin/VerifyUmbrellaSourcesJar.kt",
          "add": 0,
          "del": 92,
          "bin": false,
          "kind": "build",
          "system": "build-and-ci-skeleton"
        }
      ],
      "rest": {
        "files": 73,
        "add": 827,
        "del": 1366
      }
    }
  },
  "systems": [
    {
      "slug": "build-and-ci-skeleton",
      "name": "Build and CI skeleton",
      "slot": 7,
      "top": "Build and CI skeleton",
      "status": "built",
      "board": null
    },
    {
      "slug": "text-codecs",
      "name": "Text parsing and codecs",
      "slot": 10,
      "top": "Text parsing and codecs",
      "status": "built",
      "board": "docs/dashboards/text-codecs/index.html"
    },
    {
      "slug": "logging-events",
      "name": "Logging events",
      "slot": 12,
      "top": "Logging events",
      "status": "built",
      "board": "docs/dashboards/logging-events/index.html"
    }
  ],
  "wip": {
    "step": "landed",
    "since": "2026-12-28T00:43:50Z",
    "updated": "2026-12-28T00:43:50Z",
    "detail": "Landed in PR #106.",
    "steps": [
      "sizing",
      "interview",
      "research",
      "plan",
      "branch",
      "implementation",
      "qa",
      "remediation",
      "document",
      "landing",
      "merge",
      "landed"
    ],
    "current": [],
    "questions": [],
    "research": null,
    "interview": [],
    "plan": null,
    "stages": [
      {
        "id": "framework-build",
        "name": "The build on the framework",
        "state": "done",
        "rows": [
          "framework-pins",
          "library-convention",
          "publication",
          "output-checks",
          "fixtures-skip",
          "root-reference",
          "build-tests"
        ],
        "brief": "The six modules build on the organization's framework, with their checks and tests passing",
        "kind": "work",
        "steps": [
          {
            "id": "catalog",
            "name": "the framework's catalog in both settings files",
            "state": "done",
            "finished": "2026-12-27T22:20:47Z"
          },
          {
            "id": "convention",
            "name": "the one convention and the constants",
            "state": "done",
            "finished": "2026-12-27T22:20:54Z"
          },
          {
            "id": "modules",
            "name": "the root's and the modules' scripts",
            "state": "done",
            "finished": "2026-12-27T22:21:02Z"
          },
          {
            "id": "analysis",
            "name": "the rule set's moved key and the core's test code",
            "state": "done",
            "finished": "2026-12-27T22:24:26Z"
          },
          {
            "id": "own-tests",
            "name": "what goes and what stays of the build's own tests",
            "state": "done",
            "finished": "2026-12-27T22:34:23Z"
          },
          {
            "id": "gating",
            "name": "the agreement checks",
            "state": "done",
            "finished": "2026-12-27T22:34:28Z"
          }
        ],
        "ref": "plan.md#stage-framework-build",
        "started": "2026-12-27T22:19:57Z",
        "finished": "2026-12-27T22:35:28Z",
        "report": "The six modules build on the organization's JVM build framework 1.0.1 through the one convention `bottools.published-library`; the build's own scans, checks and the convention `bottools.kotlin-library` are gone. `./gradlew build` passes; bottools-core runs 782 cases, none failed or skipped; the build logic's test, integrationTest, e2eTest and nonfunctionalTest tasks pass."
      },
      {
        "id": "shared-marker",
        "name": "The shared `@SupportedExtension`",
        "state": "done",
        "rows": [
          "extension-marker",
          "build-tests"
        ],
        "brief": "The two text seams carry the organization's Supported Extension marker",
        "kind": "work",
        "steps": [
          {
            "id": "dependency",
            "name": "markers-core as an api dependency of the core",
            "state": "done",
            "finished": "2026-12-27T22:35:52Z"
          },
          {
            "id": "seams",
            "name": "the two seams and their tests",
            "state": "done",
            "finished": "2026-12-27T22:35:52Z"
          },
          {
            "id": "dump",
            "name": "the core's API dump",
            "state": "done",
            "finished": "2026-12-27T22:36:11Z"
          }
        ],
        "ref": "plan.md#stage-shared-marker",
        "started": "2026-12-27T22:35:28Z",
        "finished": "2026-12-27T22:37:11Z",
        "report": "`TextParser` and `TextCodec` carry the organization's `@SupportedExtension` from `markers-core` 1.0.0, an `api` dependency of bottools-core; the module's own marker and its test class are gone. The API dump loses the three lines of the old marker and nothing else. `:bottools-core:build` passes with 776 cases, none failed or skipped, and so do the build logic's gating tests."
      },
      {
        "id": "release-workflow",
        "name": "The release workflow",
        "state": "done",
        "rows": [
          "release-workflow",
          "build-tests"
        ],
        "brief": "A release is rehearsed and tagged through the organization's shared workflow",
        "kind": "work",
        "steps": [
          {
            "id": "workflow",
            "name": "the call of the shared workflow",
            "state": "done",
            "finished": "2026-12-27T22:37:19Z"
          },
          {
            "id": "workflow-gating",
            "name": "its agreement check",
            "state": "done",
            "finished": "2026-12-27T22:37:26Z"
          }
        ],
        "ref": "plan.md#stage-release-workflow",
        "started": "2026-12-27T22:37:11Z",
        "finished": "2026-12-27T22:37:26Z",
        "report": "`release.yml` calls the organization's shared release workflow: a rehearsal by default, the tags and their GitHub releases with `releases`. Three gating cases hold its triggers, its one write permission and its default modules; the action-pin case allows the shared workflow as the one exception. The gating tests pass. The workflow itself has not run: its first run is the rehearsal on the pull request."
      },
      {
        "id": "texts",
        "name": "The guide, the README and the changelog",
        "state": "done",
        "rows": [
          "contributing"
        ],
        "brief": "The contributing guide, the README and the changelog describe the new build",
        "kind": "work",
        "steps": [
          {
            "id": "contributing",
            "name": "the contributing guide",
            "state": "done",
            "finished": "2026-12-27T22:37:33Z"
          },
          {
            "id": "readme",
            "name": "the README",
            "state": "done",
            "finished": "2026-12-27T22:37:33Z"
          },
          {
            "id": "changelog",
            "name": "the changelog",
            "state": "done",
            "finished": "2026-12-27T22:37:33Z"
          },
          {
            "id": "comments",
            "name": "the style sheet's comment",
            "state": "done",
            "finished": "2026-12-27T22:37:33Z"
          }
        ],
        "ref": "plan.md#stage-texts",
        "started": "2026-12-27T22:37:26Z",
        "finished": "2026-12-27T22:37:48Z",
        "report": "The contributing guide, the README, the changelog and the head comment of the API reference's style sheet describe the build on the framework, the organization's marker, the release through GitHub Actions and the version in the root's `gradle.properties`. The style sheet's own test passes."
      },
      {
        "id": "published-files",
        "name": "The published files and the whole run",
        "state": "done",
        "rows": [
          "framework-pins",
          "publication",
          "extension-marker",
          "fixtures-skip",
          "build-tests"
        ],
        "brief": "The published files differ from before only where intended, and every test passes",
        "kind": "check",
        "steps": [
          {
            "id": "builds",
            "name": "the build and both test suites whole",
            "state": "done",
            "finished": "2026-12-27T22:44:45Z"
          },
          {
            "id": "comparison",
            "name": "the published files against the baseline's, and a consumer's compile",
            "state": "done",
            "finished": "2026-12-27T22:46:58Z"
          },
          {
            "id": "pins",
            "name": "the old pins and names, and the API dumps",
            "state": "done",
            "finished": "2026-12-27T22:47:07Z"
          }
        ],
        "ref": "plan.md#stage-published-files",
        "started": "2026-12-27T22:37:48Z",
        "finished": "2026-12-27T22:47:07Z",
        "report": "`./gradlew build`, with every task run again, and the build logic's test, integrationTest, e2eTest and nonfunctionalTest tasks pass; bottools-core runs 776 cases, none failed or skipped. The published set holds the same files as the baseline's. Its POMs, `.module` files and jars differ as the plan lists, and in three more entries that the plan's own comment changes cause: `EventLog.kt`, the line numbers of its classes, and the head comment of `dokka-styles.css`. The API reference's aggregated index page is as before. A consumer on Kotlin 2.4.21 outside the checkout compiles and runs against the set, with an interface of its own marked `@SupportedExtension`. The API dumps lose the three lines of the old marker only, and no old pin or name is left. The Release workflow's rehearsal is not yet seen: it runs on the pull request.",
        "result": "passed"
      }
    ],
    "remediation": {
      "pass": 2,
      "route": "on-the-spot"
    },
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-28T00:43:50Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-27T19:37:13Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-12-27T19:37:13Z",
          "ended": "2026-12-27T21:06:48Z",
          "endedBy": "researched",
          "to": "plan",
          "event": {
            "name": "sized",
            "at": "2026-12-27T19:37:13Z"
          },
          "detail": "Sized; the interview starts."
        }
      ],
      "plan": [
        {
          "since": "2026-12-27T21:06:48Z",
          "ended": "2026-12-27T22:11:43Z",
          "endedBy": "halted",
          "to": "plan",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-27T22:11:43Z"
          },
          "detail": "The record of the consequences says that no version moves and no required check is renamed, that a consumer gets one new dependency, `markers-core`, and that three assumptions stay open until the pull request's checks run.",
          "plan": {
            "state": "writing",
            "since": "2026-12-27T21:06:48Z",
            "stages": [
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-27T21:06:48Z",
                "finished": "2026-12-27T21:20:03Z",
                "report": "The plan moves the six modules onto the organization's build framework 1.0.1 in five stages: the build, the shared marker, the release workflow, the texts, and a check of the published files."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-27T21:20:03Z",
                "finished": "2026-12-27T22:11:43Z",
                "report": "The plan holds against the code and the issue, and a copy moved the same way builds and passes the library's tests; one new gating test was narrowed to the Java floor and the test packages, and the logging KDoc now names the Logback version it holds from.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-27T22:11:43Z",
                "finished": "2026-12-27T22:11:43Z",
                "report": "The record of the consequences says that no version moves and no required check is renamed, that a consumer gets one new dependency, `markers-core`, and that three assumptions stay open until the pull request's checks run."
              },
              {
                "id": "report",
                "state": "current",
                "started": "2026-12-27T22:11:43Z"
              }
            ]
          },
          "held": true,
          "asked": [
            {
              "text": "Do the landed plan documents whose follow-ups this change closes get a dated note saying so?",
              "options": [
                "Notes in the two documents that collect them, the build skeleton's and the core foundation's consequences",
                "The same, and also in the documents of the units #64 to #72",
                "No notes: this change's own consequences record it"
              ],
              "answer": null,
              "asked": "2026-12-27T22:11:43Z",
              "answered": "2026-12-27T22:11:44Z"
            }
          ]
        },
        {
          "since": "2026-12-27T22:11:44Z",
          "ended": "2026-12-27T22:19:57Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "resumed",
            "at": "2026-12-27T22:11:44Z"
          },
          "detail": "Resumed at the plan.",
          "plan": {
            "state": "writing",
            "since": "2026-12-27T21:06:48Z",
            "stages": [
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-27T21:06:48Z",
                "finished": "2026-12-27T21:20:03Z",
                "report": "The plan moves the six modules onto the organization's build framework 1.0.1 in five stages: the build, the shared marker, the release workflow, the texts, and a check of the published files."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-27T21:20:03Z",
                "finished": "2026-12-27T22:11:43Z",
                "report": "The plan holds against the code and the issue, and a copy moved the same way builds and passes the library's tests; one new gating test was narrowed to the Java floor and the test packages, and the logging KDoc now names the Logback version it holds from.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-27T22:11:43Z",
                "finished": "2026-12-27T22:11:43Z",
                "report": "The record of the consequences says that no version moves and no required check is renamed, that a consumer gets one new dependency, `markers-core`, and that three assumptions stay open until the pull request's checks run."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-27T22:11:43Z",
                "finished": "2026-12-27T22:19:57Z",
                "report": "The plan is complete and leaves no question open: the six modules move onto the organization's build framework 1.0.1 in one pull request, and dated notes in two earlier documents mark the follow-ups that the move closes."
              }
            ]
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-27T22:19:57Z",
          "ended": "2026-12-27T22:19:57Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-27T22:19:57Z"
          },
          "detail": "The plan is complete and leaves no question open: the six modules move onto the organization's build framework 1.0.1 in one pull request, and dated notes in two earlier documents mark the follow-ups that the move closes.",
          "branch": "feat/issue-89-library-on-the-framework"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-27T22:19:57Z",
          "ended": "2026-12-27T22:51:05Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-27T22:47:07Z",
            "note": "published-files reported done; Quality Review next"
          },
          "detail": "`./gradlew build`, with every task run again, and the build logic's test, integrationTest, e2eTest and nonfunctionalTest tasks pass; bottools-core runs 776 cases, none failed or skipped. The published set holds the same files as the baseline's. Its POMs, `.module` files and jars differ as the plan lists, and in three more entries that the plan's own comment changes cause: `EventLog.kt`, the line numbers of its classes, and the head comment of `dokka-styles.css`. The API reference's aggregated index page is as before. A consumer on Kotlin 2.4.21 outside the checkout compiles and runs against the set, with an interface of its own marked `@SupportedExtension`. The API dumps lose the three lines of the old marker only, and no old pin or name is left. The Release workflow's rehearsal is not yet seen: it runs on the pull request.",
          "stages": [
            {
              "id": "framework-build",
              "name": "The build on the framework",
              "state": "done",
              "rows": [
                "framework-pins",
                "library-convention",
                "publication",
                "output-checks",
                "fixtures-skip",
                "root-reference",
                "build-tests"
              ],
              "brief": "The six modules build on the organization's framework, with their checks and tests passing",
              "kind": "work",
              "steps": [
                {
                  "id": "catalog",
                  "name": "the framework's catalog in both settings files",
                  "state": "done",
                  "finished": "2026-12-27T22:20:47Z"
                },
                {
                  "id": "convention",
                  "name": "the one convention and the constants",
                  "state": "done",
                  "finished": "2026-12-27T22:20:54Z"
                },
                {
                  "id": "modules",
                  "name": "the root's and the modules' scripts",
                  "state": "done",
                  "finished": "2026-12-27T22:21:02Z"
                },
                {
                  "id": "analysis",
                  "name": "the rule set's moved key and the core's test code",
                  "state": "done",
                  "finished": "2026-12-27T22:24:26Z"
                },
                {
                  "id": "own-tests",
                  "name": "what goes and what stays of the build's own tests",
                  "state": "done",
                  "finished": "2026-12-27T22:34:23Z"
                },
                {
                  "id": "gating",
                  "name": "the agreement checks",
                  "state": "done",
                  "finished": "2026-12-27T22:34:28Z"
                }
              ],
              "ref": "plan.md#stage-framework-build",
              "started": "2026-12-27T22:19:57Z",
              "finished": "2026-12-27T22:35:28Z",
              "report": "The six modules build on the organization's JVM build framework 1.0.1 through the one convention `bottools.published-library`; the build's own scans, checks and the convention `bottools.kotlin-library` are gone. `./gradlew build` passes; bottools-core runs 782 cases, none failed or skipped; the build logic's test, integrationTest, e2eTest and nonfunctionalTest tasks pass."
            },
            {
              "id": "shared-marker",
              "name": "The shared `@SupportedExtension`",
              "state": "done",
              "rows": [
                "extension-marker",
                "build-tests"
              ],
              "brief": "The two text seams carry the organization's Supported Extension marker",
              "kind": "work",
              "steps": [
                {
                  "id": "dependency",
                  "name": "markers-core as an api dependency of the core",
                  "state": "done",
                  "finished": "2026-12-27T22:35:52Z"
                },
                {
                  "id": "seams",
                  "name": "the two seams and their tests",
                  "state": "done",
                  "finished": "2026-12-27T22:35:52Z"
                },
                {
                  "id": "dump",
                  "name": "the core's API dump",
                  "state": "done",
                  "finished": "2026-12-27T22:36:11Z"
                }
              ],
              "ref": "plan.md#stage-shared-marker",
              "started": "2026-12-27T22:35:28Z",
              "finished": "2026-12-27T22:37:11Z",
              "report": "`TextParser` and `TextCodec` carry the organization's `@SupportedExtension` from `markers-core` 1.0.0, an `api` dependency of bottools-core; the module's own marker and its test class are gone. The API dump loses the three lines of the old marker and nothing else. `:bottools-core:build` passes with 776 cases, none failed or skipped, and so do the build logic's gating tests."
            },
            {
              "id": "release-workflow",
              "name": "The release workflow",
              "state": "done",
              "rows": [
                "release-workflow",
                "build-tests"
              ],
              "brief": "A release is rehearsed and tagged through the organization's shared workflow",
              "kind": "work",
              "steps": [
                {
                  "id": "workflow",
                  "name": "the call of the shared workflow",
                  "state": "done",
                  "finished": "2026-12-27T22:37:19Z"
                },
                {
                  "id": "workflow-gating",
                  "name": "its agreement check",
                  "state": "done",
                  "finished": "2026-12-27T22:37:26Z"
                }
              ],
              "ref": "plan.md#stage-release-workflow",
              "started": "2026-12-27T22:37:11Z",
              "finished": "2026-12-27T22:37:26Z",
              "report": "`release.yml` calls the organization's shared release workflow: a rehearsal by default, the tags and their GitHub releases with `releases`. Three gating cases hold its triggers, its one write permission and its default modules; the action-pin case allows the shared workflow as the one exception. The gating tests pass. The workflow itself has not run: its first run is the rehearsal on the pull request."
            },
            {
              "id": "texts",
              "name": "The guide, the README and the changelog",
              "state": "done",
              "rows": [
                "contributing"
              ],
              "brief": "The contributing guide, the README and the changelog describe the new build",
              "kind": "work",
              "steps": [
                {
                  "id": "contributing",
                  "name": "the contributing guide",
                  "state": "done",
                  "finished": "2026-12-27T22:37:33Z"
                },
                {
                  "id": "readme",
                  "name": "the README",
                  "state": "done",
                  "finished": "2026-12-27T22:37:33Z"
                },
                {
                  "id": "changelog",
                  "name": "the changelog",
                  "state": "done",
                  "finished": "2026-12-27T22:37:33Z"
                },
                {
                  "id": "comments",
                  "name": "the style sheet's comment",
                  "state": "done",
                  "finished": "2026-12-27T22:37:33Z"
                }
              ],
              "ref": "plan.md#stage-texts",
              "started": "2026-12-27T22:37:26Z",
              "finished": "2026-12-27T22:37:48Z",
              "report": "The contributing guide, the README, the changelog and the head comment of the API reference's style sheet describe the build on the framework, the organization's marker, the release through GitHub Actions and the version in the root's `gradle.properties`. The style sheet's own test passes."
            },
            {
              "id": "published-files",
              "name": "The published files and the whole run",
              "state": "done",
              "rows": [
                "framework-pins",
                "publication",
                "extension-marker",
                "fixtures-skip",
                "build-tests"
              ],
              "brief": "The published files differ from before only where intended, and every test passes",
              "kind": "check",
              "steps": [
                {
                  "id": "builds",
                  "name": "the build and both test suites whole",
                  "state": "done",
                  "finished": "2026-12-27T22:44:45Z"
                },
                {
                  "id": "comparison",
                  "name": "the published files against the baseline's, and a consumer's compile",
                  "state": "done",
                  "finished": "2026-12-27T22:46:58Z"
                },
                {
                  "id": "pins",
                  "name": "the old pins and names, and the API dumps",
                  "state": "done",
                  "finished": "2026-12-27T22:47:07Z"
                }
              ],
              "ref": "plan.md#stage-published-files",
              "started": "2026-12-27T22:37:48Z",
              "finished": "2026-12-27T22:47:07Z",
              "report": "`./gradlew build`, with every task run again, and the build logic's test, integrationTest, e2eTest and nonfunctionalTest tasks pass; bottools-core runs 776 cases, none failed or skipped. The published set holds the same files as the baseline's. Its POMs, `.module` files and jars differ as the plan lists, and in three more entries that the plan's own comment changes cause: `EventLog.kt`, the line numbers of its classes, and the head comment of `dokka-styles.css`. The API reference's aggregated index page is as before. A consumer on Kotlin 2.4.21 outside the checkout compiles and runs against the set, with an interface of its own marked `@SupportedExtension`. The API dumps lose the three lines of the old marker only, and no old pin or name is left. The Release workflow's rehearsal is not yet seen: it runs on the pull request.",
              "result": "passed"
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-27T22:51:05Z",
          "ended": "2026-12-27T23:05:36Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-27T22:51:05Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-27",
              "at": "2026-12-27T23:05:36Z",
              "findings": {
                "test": 5,
                "code": 1
              },
              "severity": {
                "minor": 1,
                "other": 5
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "note": "All 980 tests pass. Asked for: tests that hold five things none holds yet. They are the umbrella's check settings, one group and version for all modules, two lines of the Release workflow, the version pins in the umbrella's POM, and that the umbrella's checks run in the configuration-cache test. The finding counted under code: the record of the published files leaves out some differences in the API pages. The findings touch the checks of published output, the publication and its POM, the release workflow and the build's own tests. A second review follows the fixes."
            }
          ]
        },
        {
          "since": "2026-12-27T23:25:31Z",
          "ended": "2026-12-27T23:32:59Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-27T23:25:31Z",
            "note": "Quality Review 2: running"
          },
          "detail": "Quality Review 2 running.",
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-27",
              "at": "2026-12-27T23:32:59Z",
              "findings": {
                "test": 0,
                "code": 1
              },
              "severity": {
                "minor": 1,
                "other": 0
              },
              "route": "on-the-spot",
              "report": "build/reports/tests/index.html",
              "note": "All 986 tests pass, and every gap that Quality Review 1 found is closed. The one finding, a minor one counted under code: a sentence of the consequences did not name `StrictPinConsumerEndToEndTest`, which now reads the umbrella's POM. It is corrected in place, with no further review."
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-27T23:05:36Z",
          "ended": "2026-12-27T23:25:31Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-27T23:24:53Z",
            "note": "fixes"
          },
          "detail": "Six more cases hold what no test held: the umbrella's strict pins and the settings of its pin and jar checks; that no build script sets a group, a version or coordinates; that a release is not cut off by another and passes on its releases; the umbrella's `dependencyManagement` for Maven consumers; the standard library version a published module asks for; and that the umbrella's jar guards and metadata check run and pass. Each was seen to fail with what it guards broken. The as-built record and the consequences list every difference of the published files, with its checked cause. The build logic's test, integrationTest, e2eTest and nonfunctionalTest tasks pass.",
          "remediation": {
            "pass": 1,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 1's findings",
                "state": "done",
                "started": "2026-12-27T23:05:36Z",
                "finished": "2026-12-27T23:24:53Z",
                "report": "Six more cases hold what no test held: the umbrella's strict pins and the settings of its pin and jar checks; that no build script sets a group, a version or coordinates; that a release is not cut off by another and passes on its releases; the umbrella's `dependencyManagement` for Maven consumers; the standard library version a published module asks for; and that the umbrella's jar guards and metadata check run and pass. Each was seen to fail with what it guards broken. The as-built record and the consequences list every difference of the published files, with its checked cause. The build logic's test, integrationTest, e2eTest and nonfunctionalTest tasks pass."
              },
              {
                "id": "review",
                "name": "Quality Review 2",
                "state": "current",
                "started": "2026-12-27T23:24:53Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-27",
              "at": "2026-12-27T23:05:36Z",
              "findings": {
                "test": 5,
                "code": 1
              },
              "severity": {
                "minor": 1,
                "other": 5
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "note": "All 980 tests pass. Asked for: tests that hold five things none holds yet. They are the umbrella's check settings, one group and version for all modules, two lines of the Release workflow, the version pins in the umbrella's POM, and that the umbrella's checks run in the configuration-cache test. The finding counted under code: the record of the published files leaves out some differences in the API pages. The findings touch the checks of published output, the publication and its POM, the release workflow and the build's own tests. A second review follows the fixes."
            }
          ]
        },
        {
          "since": "2026-12-27T23:32:59Z",
          "ended": "2026-12-27T23:32:59Z",
          "endedBy": "document",
          "to": "document",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-27T23:32:59Z",
            "note": "Quality Review 2: changes-requested"
          },
          "detail": "All 986 tests pass, and every gap of the first pass is closed. One sentence of the consequences did not name a test that now reads the umbrella's POM; it is corrected.",
          "remediation": {
            "pass": 2,
            "route": "on-the-spot"
          },
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-27",
              "at": "2026-12-27T23:32:59Z",
              "findings": {
                "test": 0,
                "code": 1
              },
              "severity": {
                "minor": 1,
                "other": 0
              },
              "route": "on-the-spot",
              "report": "build/reports/tests/index.html",
              "note": "All 986 tests pass, and every gap that Quality Review 1 found is closed. The one finding, a minor one counted under code: a sentence of the consequences did not name `StrictPinConsumerEndToEndTest`, which now reads the umbrella's POM. It is corrected in place, with no further review."
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-27T23:32:59Z",
          "ended": "2026-12-28T00:29:35Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-28T00:28:16Z",
            "note": "7 of 7 stages done"
          },
          "detail": "Document: 7 of 7 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-27T23:32:59Z",
                "finished": "2026-12-27T23:45:13Z"
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-27T23:45:13Z",
                "finished": "2026-12-27T23:59:22Z"
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "finished": "2026-12-27T23:59:22Z"
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-27T23:59:22Z",
                "finished": "2026-12-28T00:15:16Z"
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "finished": "2026-12-28T00:15:16Z"
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-28T00:15:16Z",
                "finished": "2026-12-28T00:25:04Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-28T00:25:04Z",
                "finished": "2026-12-28T00:28:16Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-28T00:29:35Z",
          "ended": "2026-12-28T00:30:11Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-28T00:29:35Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-28T00:30:11Z",
          "ended": "2026-12-28T00:43:50Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "landed",
            "at": "2026-12-28T00:40:06Z"
          },
          "detail": "Landed in PR #106."
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "changes-requested",
        "date": "2026-12-27",
        "at": "2026-12-27T23:05:36Z",
        "findings": {
          "test": 5,
          "code": 1
        },
        "severity": {
          "minor": 1,
          "other": 5
        },
        "route": "remediation",
        "report": "build/reports/tests/index.html",
        "note": "All 980 tests pass. Asked for: tests that hold five things none holds yet. They are the umbrella's check settings, one group and version for all modules, two lines of the Release workflow, the version pins in the umbrella's POM, and that the umbrella's checks run in the configuration-cache test. The finding counted under code: the record of the published files leaves out some differences in the API pages. The findings touch the checks of published output, the publication and its POM, the release workflow and the build's own tests. A second review follows the fixes."
      },
      {
        "pass": 2,
        "verdict": "changes-requested",
        "date": "2026-12-27",
        "at": "2026-12-27T23:32:59Z",
        "findings": {
          "test": 0,
          "code": 1
        },
        "severity": {
          "minor": 1,
          "other": 0
        },
        "route": "on-the-spot",
        "report": "build/reports/tests/index.html",
        "note": "All 986 tests pass, and every gap that Quality Review 1 found is closed. The one finding, a minor one counted under code: a sentence of the consequences did not name `StrictPinConsumerEndToEndTest`, which now reads the umbrella's POM. It is corrected in place, with no further review."
      }
    ],
    "qaMax": 3,
    "waitingOn": null,
    "resume": null,
    "blockers": {
      "waitsOn": [],
      "blocks": []
    },
    "landing": null,
    "asked": [
      {
        "step": "plan",
        "text": "Do the landed plan documents whose follow-ups this change closes get a dated note saying so?",
        "options": [
          "Notes in the two documents that collect them, the build skeleton's and the core foundation's consequences",
          "The same, and also in the documents of the units #64 to #72",
          "No notes: this change's own consequences record it"
        ],
        "answer": null,
        "asked": "2026-12-27T22:11:43Z",
        "answered": "2026-12-27T22:11:44Z"
      }
    ],
    "waits": [
      {
        "step": "plan",
        "since": "2026-12-27T22:11:43Z",
        "ended": "2026-12-27T22:11:44Z",
        "by": "halted"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-27T23:32:59Z",
          "finished": "2026-12-27T23:45:13Z"
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-27T23:45:13Z",
          "finished": "2026-12-27T23:59:22Z"
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "finished": "2026-12-27T23:59:22Z"
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-27T23:59:22Z",
          "finished": "2026-12-28T00:15:16Z"
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "finished": "2026-12-28T00:15:16Z"
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-28T00:15:16Z",
          "finished": "2026-12-28T00:25:04Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-28T00:25:04Z",
          "finished": "2026-12-28T00:28:16Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gap read from the issues, the roadmap and the build",
      "date": "2026-12-27",
      "ref": "../94-bottools-and-magicbot/architecture.md",
      "note": "nothing to research: written from #89, #79 and #102, the roadmap of #94 and the build at the baseline"
    },
    {
      "column": "considered",
      "label": "Options weighed",
      "date": "2026-12-27",
      "ref": "plan.md",
      "note": "in this change's own plan: each part's design names the options that do not fit, with the reason"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-27",
      "ref": "plan.md",
      "note": "five stages: the build on the framework, the shared marker, the release workflow, the texts, and a last one that compares the published files and runs every test"
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-28",
      "ref": "PR #106",
      "note": "merged as 92bb51d"
    }
  ],
  "trail": [
    {
      "date": "2026-12-27",
      "column": "gap",
      "label": "Sized; the interview starts"
    },
    {
      "date": "2026-12-27",
      "column": "gap",
      "label": "Nothing to research; the plan next"
    },
    {
      "date": "2026-12-27",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The plan moves the six modules onto the organization's build framework 1.0.1 in five stages: the build, the shared marker, the release workflow, the texts, and a check of the published files."
    },
    {
      "date": "2026-12-27",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The plan holds against the code and the issue, and a copy moved the same way builds and passes the library's tests; one new gating test was narrowed to the Java floor and the test packages, and the logging KDoc now names the Logback version it holds from."
    },
    {
      "date": "2026-12-27",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — The record of the consequences says that no version moves and no required check is renamed, that a consumer gets one new dependency, `markers-core`, and that three assumptions stay open until the pull request's checks run."
    },
    {
      "date": "2026-12-27",
      "column": "verdict",
      "label": "Halted at the plan: waiting on you (whether earlier plan documents get dated notes on the follow-ups this change closes)"
    },
    {
      "date": "2026-12-27",
      "column": "verdict",
      "label": "Resumed at the plan"
    },
    {
      "date": "2026-12-27",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Branch `feat/issue-89-library-on-the-framework` cut; implementation starts at framework-build"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "framework-build done; shared-marker current: The shared `@SupportedExtension`"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "shared-marker done; release-workflow current: The release workflow"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "release-workflow done; texts current: The guide, the README and the changelog"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "texts done; published-files current: The published files and the whole run"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Implementation done (5 stages); Quality Review next"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Quality Review 1: changes requested, 6 findings (1 minor, 5 other; 5 test, 1 code)"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Correction: fixes"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Quality Review 2: changes requested, 1 finding (1 minor; 1 code)"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Document: Reconcile documentation current"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "Document: every stage done"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "Merge: merging it"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "Landed in PR #106, merge 92bb51d",
      "ref": "PR #106"
    }
  ],
  "rows": [
    {
      "id": "framework-pins",
      "group": "Code",
      "name": "The framework's catalog and the tools' versions",
      "system": "build-and-ci-skeleton",
      "where": "`settings.gradle.kts` · `build-logic/build.gradle.kts` · `build.gradle.kts`",
      "gap": {
        "kind": "debt",
        "summary": "The build pins its own tools, and its Kotlin is a release candidate. Kotlin, Dokka, detekt, the JUnit BOM and logback each stand behind the versions the framework carries, and a pin named in both builds has to be moved in both. The framework publishes one catalog for all of them, `build-catalog`, whose latest release is 1.0.1.",
        "evidence": [
          "`settings.gradle.kts:6` — Kotlin 2.5.0-RC; the framework carries 2.5.0",
          "`settings.gradle.kts:8` — Dokka 2.3.0; the framework carries 2.3.1",
          "`build-logic/build.gradle.kts:20` — detekt 2.0.0-alpha.6; the framework carries 2.0.0-alpha.7",
          "`build-logic/src/main/kotlin/BotToolsBuild.kt:70` — logback 1.6.7, and the JUnit BOM 5.11.4 at line 73; the framework carries 1.6.8 and 5.14.5",
          "#89 — written for 1.0.0; Maven Central serves `build-catalog` 1.0.1 since 2026-12-27"
        ],
        "source": "#89; the roadmap of #94, §4 and §7.1",
        "link": "../94-bottools-and-magicbot/architecture.md#71-the-build-frameworks-roadmap"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Both settings files import the framework's published catalog, `build-catalog` 1.0.1, as `spartan`.",
            "ref": "plan.md#the-frameworks-catalog-and-the-tools-versions",
            "excerpt": {
              "ref": "plan.md#the-frameworks-catalog-and-the-tools-versions",
              "heading": "The framework's catalog and the tools' versions",
              "paragraph": "`io.github.spartanlaboratories:build-catalog:1.0.1` is imported as the catalog `spartan` in the root `settings.gradle.kts` and in `build-logic/settings.gradle.kts`, which is a build of its own and reads no root setting. A gating test keeps the two lines equal. No other line of a build script names a version of Kotlin, Dokka, detekt, the validator, the Maven publish plugin, JUnit or the tests' Logback.",
              "hash": "80c02594b59e"
            }
          },
          {
            "text": "No other line of a build script names a version of Kotlin, Dokka, detekt, the validator, the Maven publish plugin, JUnit or the tests' Logback.",
            "ref": "plan.md#the-frameworks-catalog-and-the-tools-versions",
            "excerpt": {
              "ref": "plan.md#the-frameworks-catalog-and-the-tools-versions",
              "heading": "The framework's catalog and the tools' versions",
              "paragraph": "`io.github.spartanlaboratories:build-catalog:1.0.1` is imported as the catalog `spartan` in the root `settings.gradle.kts` and in `build-logic/settings.gradle.kts`, which is a build of its own and reads no root setting. A gating test keeps the two lines equal. No other line of a build script names a version of Kotlin, Dokka, detekt, the validator, the Maven publish plugin, JUnit or the tests' Logback.",
              "hash": "80c02594b59e"
            }
          },
          {
            "text": "A gating test keeps the two catalog lines equal.",
            "ref": "plan.md#the-frameworks-catalog-and-the-tools-versions",
            "excerpt": {
              "ref": "plan.md#the-frameworks-catalog-and-the-tools-versions",
              "heading": "The framework's catalog and the tools' versions",
              "paragraph": "`io.github.spartanlaboratories:build-catalog:1.0.1` is imported as the catalog `spartan` in the root `settings.gradle.kts` and in `build-logic/settings.gradle.kts`, which is a build of its own and reads no root setting. A gating test keeps the two lines equal. No other line of a build script names a version of Kotlin, Dokka, detekt, the validator, the Maven publish plugin, JUnit or the tests' Logback.",
              "hash": "80c02594b59e"
            }
          }
        ],
        "defense": "The framework's catalog holds the tools' versions as one set, so moving to another release of it changes two lines and nothing else. The newer tools bring small work of their own: detekt moves one rule to another rule set and reports more in the core's test code, and Logback's JSON encoder now writes a number and a boolean as such.",
        "steps": [
          {
            "id": "catalog",
            "what": "Import `build-catalog` 1.0.1 as `spartan` in both settings files, and take the tools of `build-logic` from it.",
            "files": [
              "settings.gradle.kts",
              "build-logic/settings.gradle.kts",
              "build-logic/build.gradle.kts"
            ],
            "check": "`./gradlew build` and `./gradlew -p build-logic test integrationTest e2eTest nonfunctionalTest`",
            "link": "plan.md#settingsgradlekts"
          },
          {
            "id": "analysis",
            "what": "Move detekt's `ForEachOnRange` to its new rule set, correct the core's test code where the newer detekt reports, and say in the KDoc of `EventLog` what Logback writes from 1.6.8 on.",
            "files": [
              "config/detekt/detekt.yml",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/ConfigPropertiesTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/ConfigReadTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsListDeterministicTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/config/ConfigFilesIntegrationTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/logging/EventLogOutputIntegrationTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/logging/EventLogNonFunctionalTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/text/CodecCase.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/logging/EventLog.kt"
            ],
            "check": "`./gradlew :bottools-core:build`",
            "link": "plan.md#configdetektdetektyml"
          },
          {
            "id": "gating",
            "what": "Check that the two catalog lines name one version, and that the modules resolve from Maven Central alone.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/RootScriptsAgreementGatingTest.kt"
            ],
            "check": "`./gradlew -p build-logic gatingTest`",
            "link": "plan.md#new-gating-cases"
          },
          {
            "id": "pins",
            "what": "Search the repository for the old versions and names.",
            "check": "the search of the plan's acceptance prints nothing",
            "link": "plan.md#acceptance"
          }
        ],
        "tests": [
          "gating — `RootScriptsAgreementGatingTest`: both settings scripts import one version of the catalog, each once, and no build script declares a repository",
          "integration — the `Detekt…IntegrationTest` classes: the framework's configuration with this repository's overrides",
          "integration — `EventLogOutputIntegrationTest`: the JSON encoder keeps a count a number, a flag a boolean and a text one string",
          "run again on the new versions — the tests that rest on a pin, `TextCodecsDurationDeterministicTest`, `ResultHelpersLinkageTest` and `EventLogTest` among them"
        ],
        "risks": [
          "The two catalog lines could drift apart; the gating case holds them equal",
          "Every nested build resolves the catalog from Maven Central, which answers some networks with 429",
          "detekt `2.0.0-alpha.7` is built on Kotlin `2.4.10`, so its reduced accuracy on newer language features stays",
          "Nothing tells this repository of a new release of the framework: its two lines are moved by hand"
        ],
        "source": "plan.md, The framework's catalog and the tools' versions; Facts about the framework and the tools; Risks and edge cases",
        "link": "plan.md#the-frameworks-catalog-and-the-tools-versions"
      },
      "options": [
        {
          "id": "published-catalog",
          "name": "The framework's published catalog 1.0.1, imported in both settings files",
          "verdict": "accepted",
          "signature": "versionCatalogs { create(\"spartan\") { from(\"io.github.spartanlaboratories:build-catalog:1.0.1\") } }",
          "link": "plan.md#the-frameworks-catalog-and-the-tools-versions",
          "summary": "One line names the version of every tool the build takes from the framework. It stands in both settings files, because `build-logic` is a build of its own and reads no root setting.",
          "source": "plan.md, The framework's catalog and the tools' versions"
        },
        {
          "id": "versions-written-here",
          "name": "The versions written out in this repository",
          "why": "Each framework release would change several lines, and nothing would keep the set together.",
          "verdict": "declined",
          "link": "plan.md#the-frameworks-catalog-and-the-tools-versions",
          "source": "plan.md, The framework's catalog and the tools' versions"
        },
        {
          "id": "one-shared-line",
          "name": "One line read by both settings scripts",
          "why": "A script would read and parse a file to save one line.",
          "verdict": "declined",
          "link": "plan.md#the-frameworks-catalog-and-the-tools-versions",
          "source": "plan.md, The framework's catalog and the tools' versions"
        },
        {
          "id": "framework-1-0-0",
          "name": "Framework 1.0.0",
          "why": "Its Java-floor check does not look at versioned classes, the defect of #102.",
          "verdict": "declined",
          "link": "plan.md#the-frameworks-catalog-and-the-tools-versions",
          "summary": "The release the issue was written for. The check is corrected in 1.0.1.",
          "source": "plan.md, The framework's catalog and the tools' versions"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "Both settings files import `build-catalog` 1.0.1 as `spartan`.",
            "state": "as-planned"
          },
          {
            "text": "No other line of a build script names a version of those tools. The search for the old versions and names found none.",
            "state": "as-planned"
          },
          {
            "text": "`RootScriptsAgreementGatingTest` was given a case that fails when the two catalog lines differ, or when either stands more than once.",
            "state": "as-planned"
          }
        ],
        "files": [
          "settings.gradle.kts",
          "build-logic/settings.gradle.kts",
          "build-logic/build.gradle.kts",
          "build.gradle.kts",
          "config/detekt/detekt.yml",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/logging/EventLog.kt",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/RootScriptsAgreementGatingTest.kt"
        ],
        "tests": "`RootScriptsAgreementGatingTest` (19 cases), the five `Detekt…IntegrationTest` classes (37) and `EventLogOutputIntegrationTest` (4) pass.",
        "commits": [
          "eef6b7c",
          "3da4a10"
        ],
        "link": "final-implementation.md"
      }
    },
    {
      "id": "library-convention",
      "group": "Code",
      "name": "The module convention",
      "system": "build-and-ci-skeleton",
      "where": "`bottools.kotlin-library` · the six modules' build scripts",
      "gap": {
        "kind": "debt",
        "summary": "The convention of every module is a copy of what `build-jvm-library` gives. It sets the toolchain, the Kotlin language version, explicit API mode, the Java floor, the public API dump, detekt with type resolution, the seven test sets and the test dependencies. Only a few values are the library's own: a Java floor of 21, where the framework's default is 11, its experimental marker and the `bottools` part of its test packages.",
        "evidence": [
          "`build-logic/src/main/kotlin/bottools.kotlin-library.gradle.kts:21` — toolchain, explicit API mode, language version and floor",
          "`build-logic/src/main/kotlin/bottools.kotlin-library.gradle.kts:42` — the experimental marker left out of the API dump",
          "`build-logic/src/main/kotlin/BotToolsBuild.kt:55` — the Java floor, 21",
          "`build-logic/src/main/kotlin/BotToolsBuild.kt:117` — the seven test sets, listed here a second time"
        ],
        "source": "#89; the roadmap of #94, §7.1",
        "link": "../94-bottools-and-magicbot/architecture.md#71-the-build-frameworks-roadmap"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "One convention plugin, `bottools.published-library`, applies the framework's JVM library plugin and its publishing plugin.",
            "ref": "plan.md#the-module-convention",
            "excerpt": {
              "ref": "plan.md#the-module-convention",
              "heading": "The module convention",
              "paragraph": "One convention applies both framework plugins and holds what the six modules share.",
              "hash": "c58eb6279f32"
            }
          },
          {
            "text": "The convention holds the values the six modules share.",
            "ref": "plan.md#the-module-convention",
            "excerpt": {
              "ref": "plan.md#the-module-convention",
              "heading": "The module convention",
              "paragraph": "One convention applies both framework plugins and holds what the six modules share.",
              "hash": "c58eb6279f32"
            }
          },
          {
            "text": "A module's script states its name, its description and what it alone needs.",
            "ref": "plan.md#the-module-convention",
            "excerpt": {
              "ref": "plan.md#the-module-convention",
              "heading": "The module convention",
              "paragraph": "One convention applies both framework plugins and holds what the six modules share.",
              "hash": "c58eb6279f32"
            }
          }
        ],
        "defense": "The framework gives a module its compilation, its checks, its tests and its publication. What is left is what the six modules share, and one convention holds that once. The Java floor and the test packages are stated in it, because the framework's floor is 11 by default and nothing else would notice a wrong value.",
        "steps": [
          {
            "id": "convention",
            "what": "Write `bottools.published-library` anew over the framework's two plugins, delete `bottools.kotlin-library`, and leave in `BotToolsBuild` only what is the library's own.",
            "files": [
              "build-logic/src/main/kotlin/bottools.published-library.gradle.kts",
              "build-logic/src/main/kotlin/bottools.kotlin-library.gradle.kts",
              "build-logic/src/main/kotlin/BotToolsBuild.kt"
            ],
            "check": "`./gradlew build` and `./gradlew -p build-logic test integrationTest e2eTest nonfunctionalTest`",
            "link": "plan.md#build-logicsrcmainkotlinbottoolspublished-librarygradlekts"
          },
          {
            "id": "modules",
            "what": "State each module's name and description in `spartanBuild { pom { … } }`, with what it alone needs.",
            "files": [
              "bottools-core/build.gradle.kts",
              "bottools-data-sqlite/build.gradle.kts",
              "bottools-http/build.gradle.kts",
              "bottools-stats/build.gradle.kts",
              "bottools-plugins/build.gradle.kts",
              "bottools/build.gradle.kts"
            ],
            "check": "`./gradlew build` and `./gradlew -p build-logic test integrationTest e2eTest nonfunctionalTest`",
            "link": "plan.md#the-modules-scripts"
          },
          {
            "id": "gating",
            "what": "Check that the one convention applies both plugins and states the Java floor and the test packages.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/BuildLogicPluginsGatingTest.kt"
            ],
            "check": "`./gradlew -p build-logic gatingTest`",
            "link": "plan.md#new-gating-cases"
          }
        ],
        "tests": [
          "gating — `BuildLogicPluginsGatingTest`: the only convention plugin, its two plugins, and its Java floor with the test packages",
          "e2e — `IncludedBuildEndToEndTest`: the library compiles the included `build-logic` and applies its convention plugin from it",
          "nonfunctional — `ConfigurationCacheReuseNonFunctionalTest`: the convention and the umbrella under the configuration cache"
        ],
        "risks": [
          "A module without a POM description fails its `check`; the failure names the setting",
          "The tests' Logback stands on the test runtime classpath alone, so a module whose tests compile against it has to declare it, as `bottools-core` does"
        ],
        "source": "plan.md, The module convention; New gating cases; Risks and edge cases; consequences.md §2.1",
        "link": "plan.md#the-module-convention"
      },
      "options": [
        {
          "id": "one-convention",
          "name": "One convention over both framework plugins",
          "verdict": "accepted",
          "link": "plan.md#the-module-convention",
          "summary": "The six modules' shared values stand once: the Java floor, the experimental marker, the test packages, the repository's address, the inception year and the footer of the API pages.",
          "source": "plan.md, The module convention"
        },
        {
          "id": "plugins-in-each-module",
          "name": "The framework's plugins applied in each module script",
          "why": "The shared values would be repeated six times.",
          "verdict": "declined",
          "link": "plan.md#the-module-convention",
          "source": "plan.md, The module convention"
        },
        {
          "id": "second-convention",
          "name": "A second convention for a module that is not published",
          "why": "No module would apply it.",
          "verdict": "declined",
          "link": "plan.md#the-module-convention",
          "source": "plan.md, The module convention"
        },
        {
          "id": "new-id",
          "name": "Another id for the convention",
          "why": "The fixtures check's failure message names this id, and its wording is #76.",
          "verdict": "declined",
          "link": "plan.md#the-module-convention",
          "source": "plan.md, The module convention"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`bottools.published-library` was written anew over the framework's JVM library plugin and its publishing plugin, and `bottools.kotlin-library` was deleted.",
            "state": "as-planned"
          },
          {
            "text": "The convention holds the Java floor of 21, the experimental marker, the test packages' suffix, the repository's address, the inception year and the footer of the API pages.",
            "state": "as-planned"
          },
          {
            "text": "Each of the six module scripts states its name and description, and what it alone needs: `bottools-core` its test fixtures and the Logback its tests compile against.",
            "state": "as-planned"
          }
        ],
        "files": [
          "build-logic/src/main/kotlin/bottools.published-library.gradle.kts",
          "build-logic/src/main/kotlin/bottools.kotlin-library.gradle.kts",
          "build-logic/src/main/kotlin/BotToolsBuild.kt",
          "bottools-core/build.gradle.kts",
          "bottools-data-sqlite/build.gradle.kts",
          "bottools-http/build.gradle.kts",
          "bottools-stats/build.gradle.kts",
          "bottools-plugins/build.gradle.kts",
          "bottools/build.gradle.kts",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/BuildLogicPluginsGatingTest.kt"
        ],
        "tests": "`BuildLogicPluginsGatingTest` (6 cases), `IncludedBuildEndToEndTest` (2) and `ConfigurationCacheReuseNonFunctionalTest` (7) pass.",
        "commits": [
          "eef6b7c"
        ],
        "link": "final-implementation.md"
      }
    },
    {
      "id": "publication",
      "group": "Code",
      "name": "The publication and its POM",
      "system": "build-and-ci-skeleton",
      "where": "`bottools.published-library`",
      "gap": {
        "kind": "bug",
        "summary": "The POM of every module names an address nobody can use. Its SCM connection is a `git://` address, a protocol GitHub no longer serves, and the licence gives its web address as its `distribution`, where Maven knows two values, `repo` and `manual` (#79). A published POM cannot be changed, so this has to be right before the first release. The rest of the publication is a copy of what `build-publishing` gives, and that plugin writes both entries in the right form.",
        "evidence": [
          "`build-logic/src/main/kotlin/bottools.published-library.gradle.kts:58` — `scm:git:git://github.com/…`",
          "`build-logic/src/main/kotlin/bottools.published-library.gradle.kts:46` — the licence's address as its `distribution`",
          "`build-logic/src/main/kotlin/bottools.published-library.gradle.kts:29` — signing, coordinates, the sources jar and the Dokka javadoc jar, set here",
          "`build-logic/src/test/kotlin/com/spartanlabs/testing/e2e/bottools/buildlogic/PublishToMavenLocalEndToEndTest.kt:155` — a test that expects the `git://` address"
        ],
        "source": "#89 and #79; the roadmap of #94, §4",
        "link": "../94-bottools-and-magicbot/architecture.md#4-non-goals-and-follow-ups"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The licence, the developer, the SCM block and the source links are the framework's.",
            "ref": "plan.md#the-publication-and-its-pom",
            "excerpt": {
              "ref": "plan.md#the-publication-and-its-pom",
              "heading": "The publication and its POM",
              "paragraph": "The licence, the developer, the SCM block and the source links are the framework's. The repository's address, the inception year, the names and the descriptions come from this repository. The group and the version stand in the root's `gradle.properties`.",
              "hash": "80426443bb59"
            }
          },
          {
            "text": "The SCM connection is `https`, which closes #79.",
            "ref": "plan.md#the-publication-and-its-pom",
            "excerpt": {
              "ref": "plan.md#the-publication-and-its-pom",
              "heading": "The publication and its POM",
              "paragraph": "The licence, the developer, the SCM block and the source links are the framework's. The repository's address, the inception year, the names and the descriptions come from this repository. The group and the version stand in the root's `gradle.properties`.",
              "hash": "80426443bb59"
            }
          },
          {
            "text": "The repository's address, the inception year, the names and the descriptions come from this repository.",
            "ref": "plan.md#the-publication-and-its-pom",
            "excerpt": {
              "ref": "plan.md#the-publication-and-its-pom",
              "heading": "The publication and its POM",
              "paragraph": "The licence, the developer, the SCM block and the source links are the framework's. The repository's address, the inception year, the names and the descriptions come from this repository. The group and the version stand in the root's `gradle.properties`.",
              "hash": "80426443bb59"
            }
          },
          {
            "text": "The group and the version stand once, in the root's `gradle.properties`.",
            "ref": "plan.md#the-publication-and-its-pom",
            "excerpt": {
              "ref": "plan.md#the-publication-and-its-pom",
              "heading": "The publication and its POM",
              "paragraph": "The licence, the developer, the SCM block and the source links are the framework's. The repository's address, the inception year, the names and the descriptions come from this repository. The group and the version stand in the root's `gradle.properties`.",
              "hash": "80426443bb59"
            }
          }
        ],
        "defense": "The framework writes the licence and the SCM address in the right form, so #79 is fixed with no code here. The convention makes the publication itself, with the jars the framework would choose: it then exists while a module's script runs, and the skip of the test fixtures and the umbrella's script can reach it.",
        "steps": [
          {
            "id": "convention",
            "what": "Set the repository's address, the inception year and the footer in the convention, and make the publication there.",
            "files": [
              "build-logic/src/main/kotlin/bottools.published-library.gradle.kts"
            ],
            "check": "`./gradlew build` and `./gradlew -p build-logic test integrationTest e2eTest nonfunctionalTest`",
            "link": "plan.md#build-logicsrcmainkotlinbottoolspublished-librarygradlekts"
          },
          {
            "id": "modules",
            "what": "Put the group and the version in the root's `gradle.properties`, and today's names and descriptions in the modules' scripts.",
            "files": [
              "gradle.properties",
              "bottools-core/build.gradle.kts",
              "bottools-data-sqlite/build.gradle.kts",
              "bottools-http/build.gradle.kts",
              "bottools-stats/build.gradle.kts",
              "bottools-plugins/build.gradle.kts",
              "bottools/build.gradle.kts"
            ],
            "check": "`./gradlew build` and `./gradlew -p build-logic test integrationTest e2eTest nonfunctionalTest`",
            "link": "plan.md#gradleproperties"
          },
          {
            "id": "own-tests",
            "what": "Cut the case on the POM to what the convention and the module state.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/e2e/bottools/buildlogic/PublishToMavenLocalEndToEndTest.kt"
            ],
            "check": "`./gradlew -p build-logic e2eTest`",
            "link": "plan.md#the-builds-own-tests-what-stays"
          },
          {
            "id": "gating",
            "what": "Check that `gradle.properties` holds the group and one version.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/RootScriptsAgreementGatingTest.kt"
            ],
            "check": "`./gradlew -p build-logic gatingTest`",
            "link": "plan.md#new-gating-cases"
          },
          {
            "id": "comparison",
            "what": "Compare the published files with the baseline's, module by module.",
            "check": "each published file is compared with the baseline's, made with `./gradlew publishToMavenLocal` in both checkouts",
            "link": "plan.md#acceptance"
          }
        ],
        "tests": [
          "e2e — `PublishToMavenLocalEndToEndTest`: a module's POM carries its coordinates, the convention's values and its own name and description",
          "gating — `RootScriptsAgreementGatingTest`: the root's `gradle.properties` holds the group and one version",
          "once, by hand or script — the published files differ from the baseline's only where the plan lists it"
        ],
        "risks": [
          "No test repeats the comparison: a later release of the framework that changes a POM field or a jar is noticed only where a check or the end-to-end test reads it",
          "Nothing of this library has been uploaded yet, so Maven Central's own validation meets these files first at the release (#16)"
        ],
        "source": "plan.md, The publication and its POM; Acceptance; consequences.md §5",
        "link": "plan.md#the-publication-and-its-pom"
      },
      "options": [
        {
          "id": "framework-values",
          "name": "The framework's values, with this repository's address, year and names",
          "verdict": "accepted",
          "link": "plan.md#the-publication-and-its-pom",
          "summary": "The POM's licence, developer, SCM block and source links are written by the framework. The address, the inception year, the names and the descriptions are this repository's.",
          "source": "plan.md, The publication and its POM"
        },
        {
          "id": "todays-wording",
          "name": "The framework's values overridden back to today's wording",
          "why": "No consumer gains by it.",
          "verdict": "declined",
          "link": "plan.md#the-publication-and-its-pom",
          "source": "plan.md, The publication and its POM"
        },
        {
          "id": "version-in-code",
          "name": "The version in `BotToolsBuild`",
          "why": "The release rehearsal watches `gradle.properties`, and a version in code recompiles `build-logic`.",
          "verdict": "declined",
          "link": "plan.md#the-publication-and-its-pom",
          "source": "plan.md, The publication and its POM"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "changes": [
          {
            "what": "The published files also differ in `EventLog.kt`, in the line numbers of its classes and in the head comment of `dokka-styles.css`, which the list in point 2 of the plan's acceptance does not name.",
            "why": "The plan's own changes to comments cause them: the KDoc of `EventLog`, and the head comment of the style sheet.",
            "when": "Implementation, stage `published-files`",
            "ref": "3da4a10",
            "link": "final-implementation.md#the-published-files-differ-in-more-places-than-the-plans-list"
          },
          {
            "what": "The API pages in the javadoc jars differ in more places than the plan's list: links to constructor parameters on six pages, a hash in `suspend-catching.html`, the pages of `EventLog`, and the entries of the removed marker in the package's index page and the navigation.",
            "why": "Dokka 2.3.1 writes the links, the hash changes from run to run, the KDoc of `EventLog` is one line longer, and the marker's page is gone. Each cause was checked.",
            "when": "Quality Review 1 fixes",
            "link": "final-implementation.md#the-published-files-differ-in-more-places-than-the-plans-list"
          },
          {
            "what": "`RootScriptsAgreementGatingTest` has a case beyond the plan's list: no build script sets a group, a version or coordinates.",
            "why": "A module's own `version` would replace the one of `gradle.properties`, and no other test would fail.",
            "when": "Quality Review 1 fixes",
            "ref": "eef6b7c",
            "link": "final-implementation.md#four-cases-more-than-the-plans-list"
          },
          {
            "what": "`PublishToMavenLocalEndToEndTest` keeps a case of the removed `ReleasableMetadataIntegrationTest`: every module's metadata asks for the standard library at the build's Kotlin version.",
            "why": "The framework's tests check that a `kotlin-stdlib` resolves, not which version is asked for.",
            "when": "Quality Review 1 fixes",
            "ref": "eef6b7c",
            "link": "final-implementation.md#two-cases-of-releasablemetadataintegrationtest-stay-in-the-end-to-end-tests"
          }
        ],
        "statements": [
          {
            "text": "The licence, the developer, the SCM block and the source links are written by the framework, and the convention states none of them.",
            "state": "as-planned"
          },
          {
            "text": "The SCM connection was moved to `https`, which corrects the address of #79.",
            "state": "as-planned"
          },
          {
            "text": "The convention gives the repository's address and the inception year, and each module's script its name and description.",
            "state": "as-planned"
          },
          {
            "text": "The group and the version were moved to the root's `gradle.properties`, one line each.",
            "state": "as-planned"
          }
        ],
        "files": [
          "gradle.properties",
          "build-logic/src/main/kotlin/bottools.published-library.gradle.kts",
          "bottools-core/build.gradle.kts",
          "bottools-data-sqlite/build.gradle.kts",
          "bottools-http/build.gradle.kts",
          "bottools-stats/build.gradle.kts",
          "bottools-plugins/build.gradle.kts",
          "bottools/build.gradle.kts",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/e2e/bottools/buildlogic/PublishToMavenLocalEndToEndTest.kt",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/RootScriptsAgreementGatingTest.kt"
        ],
        "tests": "`PublishToMavenLocalEndToEndTest` (4 cases) and `RootScriptsAgreementGatingTest` (19) pass.",
        "verified": "The published files were compared once with the baseline's, entry by entry: the same files, and no signature, instruction or style rule differs beyond the plan's list.",
        "commits": [
          "eef6b7c"
        ],
        "link": "final-implementation.md#the-published-files-differ-in-more-places-than-the-plans-list"
      }
    },
    {
      "id": "output-checks",
      "group": "Code",
      "name": "The checks of published output",
      "system": "build-and-ci-skeleton",
      "where": "`build-logic/src/main/kotlin`: the scans and their tasks",
      "gap": {
        "kind": "bug",
        "summary": "`verifyJavaFloor` passes a jar that the floor's own Java cannot run. It leaves out every class under `META-INF/versions/`, while a runtime loads those of the folders up to its own release (#102). The framework's copy of this check was corrected in 1.0.1. The checks for a logging backend, for releasable metadata and for the umbrella's two jars are copies of the framework's too.",
        "evidence": [
          "`build-logic/src/main/kotlin/JavaFloorScan.kt:111` — a class under `META-INF/versions/` is never checked, whatever its folder",
          "SpartanLaboratories/SpartanLabsBuildFramework#73 — the same defect in the framework, closed on 2026-12-27 and released in 1.0.1",
          "`bottools/build.gradle.kts:21` — the umbrella's strict pins, given to the library's own task",
          "`bottools/build.gradle.kts:35` — the check of the umbrella's sources jar, registered by hand, and that of its javadoc jar at line 43"
        ],
        "source": "#89 and #102; the roadmap of #94, §7.1",
        "link": "../94-bottools-and-magicbot/architecture.md#71-the-build-frameworks-roadmap"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The five checks of published output come from the framework, under the same names.",
            "ref": "plan.md#the-checks-of-published-output",
            "excerpt": {
              "ref": "plan.md#the-checks-of-published-output",
              "heading": "The checks of published output",
              "paragraph": "`verifyJavaFloor`, `verifyNoLoggingBackend`, `verifyReleasableMetadata`, `verifyUmbrellaSourcesJar` and `verifyUmbrellaJavadocJar` come from the framework under the same names, with their reports at the same paths. They are set through `spartanBuild { checks { … } }`, which here holds the umbrella's strict pins and the list of modules in its folded jars. The framework's floor scan covers #102. The metadata check reads the release tag from the Gradle property `spartanBuild.releaseTag`; nothing here passes it.",
              "hash": "1667b17a356f"
            }
          },
          {
            "text": "The framework's floor scan holds the classes under `META-INF/versions/` to the floor, which closes #102.",
            "ref": "plan.md#the-checks-of-published-output",
            "excerpt": {
              "ref": "plan.md#the-checks-of-published-output",
              "heading": "The checks of published output",
              "paragraph": "`verifyJavaFloor`, `verifyNoLoggingBackend`, `verifyReleasableMetadata`, `verifyUmbrellaSourcesJar` and `verifyUmbrellaJavadocJar` come from the framework under the same names, with their reports at the same paths. They are set through `spartanBuild { checks { … } }`, which here holds the umbrella's strict pins and the list of modules in its folded jars. The framework's floor scan covers #102. The metadata check reads the release tag from the Gradle property `spartanBuild.releaseTag`; nothing here passes it.",
              "hash": "1667b17a356f"
            }
          },
          {
            "text": "The umbrella's strict pins and the list of its folded modules are set through `spartanBuild.checks`.",
            "ref": "plan.md#the-checks-of-published-output",
            "excerpt": {
              "ref": "plan.md#the-checks-of-published-output",
              "heading": "The checks of published output",
              "paragraph": "`verifyJavaFloor`, `verifyNoLoggingBackend`, `verifyReleasableMetadata`, `verifyUmbrellaSourcesJar` and `verifyUmbrellaJavadocJar` come from the framework under the same names, with their reports at the same paths. They are set through `spartanBuild { checks { … } }`, which here holds the umbrella's strict pins and the list of modules in its folded jars. The framework's floor scan covers #102. The metadata check reads the release tag from the Gradle property `spartanBuild.releaseTag`; nothing here passes it.",
              "hash": "1667b17a356f"
            }
          }
        ],
        "defense": "The scans here are copies, and #102 is a fault that had to be fixed in both. The framework's floor scan now holds a versioned class to the floor unless its folder is that of a release above it, so taking it fixes #102 with no code written here.",
        "steps": [
          {
            "id": "convention",
            "what": "Delete the scans and the tasks the framework provides.",
            "files": [
              "build-logic/src/main/kotlin/JavaFloorScan.kt",
              "build-logic/src/main/kotlin/LoggingBackendScan.kt",
              "build-logic/src/main/kotlin/ReleasableMetadataScan.kt",
              "build-logic/src/main/kotlin/UmbrellaJarScan.kt",
              "build-logic/src/main/kotlin/VerifyJavaFloor.kt",
              "build-logic/src/main/kotlin/VerifyNoLoggingBackend.kt",
              "build-logic/src/main/kotlin/VerifyReleasableMetadata.kt",
              "build-logic/src/main/kotlin/VerifyUmbrellaJavadocJar.kt",
              "build-logic/src/main/kotlin/VerifyUmbrellaSourcesJar.kt"
            ],
            "check": "`./gradlew build` and `./gradlew -p build-logic test integrationTest e2eTest nonfunctionalTest`",
            "link": "plan.md#deleted-from-build-logicsrcmainkotlin"
          },
          {
            "id": "modules",
            "what": "Give the umbrella's strict pins and folded modules to the framework's checks.",
            "files": [
              "bottools/build.gradle.kts"
            ],
            "check": "`./gradlew build` and `./gradlew -p build-logic test integrationTest e2eTest nonfunctionalTest`",
            "link": "plan.md#the-modules-scripts"
          },
          {
            "id": "own-tests",
            "what": "Delete the tests of the scans and checks, each of which the framework proves, and set the sample umbrella's checks as the real one does.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/component/bottools/buildlogic/",
              "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/buildlogic/",
              "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/",
              "build-logic/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/buildlogic/ConfigurationCacheReuseNonFunctionalTest.kt"
            ],
            "check": "`./gradlew build` and `./gradlew -p build-logic test integrationTest e2eTest nonfunctionalTest`",
            "link": "plan.md#the-builds-own-tests-what-goes"
          }
        ],
        "tests": [
          "`./gradlew build` — each module's `check` runs the framework's checks on the real files",
          "e2e — `StrictPinConsumerEndToEndTest`: the strict pins hold for a consumer",
          "nonfunctional — `ConfigurationCacheReuseNonFunctionalTest`: the umbrella's checks under the configuration cache",
          "in the framework — `JavaFloorScanDeterministicTest` and `JavaFloorScanComponentTest`: a versioned class is held to the floor unless its folder is above it"
        ],
        "risks": [
          "The checks are not tested here again: a fault of the framework that shows only in a build of this shape would show in the build itself, with no test to name it",
          "Inside `dependencies { }` the name `modules` is Gradle's own, so a script of the umbrella's shape that names a value so does not compile"
        ],
        "source": "plan.md, The checks of published output; The build's own tests: what goes; Risks and edge cases; consequences.md §5",
        "link": "plan.md#the-checks-of-published-output"
      },
      "options": [
        {
          "id": "framework-checks",
          "name": "The framework's five checks",
          "verdict": "accepted",
          "link": "plan.md#the-checks-of-published-output",
          "summary": "The checks keep their names and the places of their reports. The umbrella's strict pins and its folded modules are given to them as settings.",
          "source": "plan.md, The checks of published output"
        },
        {
          "id": "own-scans-beside",
          "name": "This repository's scans kept beside the framework's",
          "why": "Each fix would be made twice, and #102 is one that would have been.",
          "verdict": "declined",
          "link": "plan.md#the-checks-of-published-output",
          "source": "plan.md, The checks of published output"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The build's own scans and their tasks were deleted. The five checks come from the framework, under the same names.",
            "state": "as-planned"
          },
          {
            "text": "The floor check is the framework's of 1.0.1, which holds the classes under `META-INF/versions/` to the floor, except those in the folder of a release above it. That corrects #102.",
            "state": "as-planned"
          },
          {
            "text": "The umbrella's script gives its strict pins and the list of its folded modules through `spartanBuild.checks`.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "Two cases beyond the plan's list hold the umbrella's checks: one of `RootScriptsAgreementGatingTest` on its strict pins and the settings of its checks, and one of `ConfigurationCacheReuseNonFunctionalTest` that its two jar guards and its metadata check pass.",
            "why": "Without those settings the framework checks no pin and skips both jar guards, and no other test would fail.",
            "when": "Quality Review 1 fixes",
            "ref": "eef6b7c",
            "link": "final-implementation.md#four-cases-more-than-the-plans-list"
          },
          {
            "what": "`StrictPinConsumerEndToEndTest` keeps a case of the removed `ReleasableMetadataIntegrationTest`: the umbrella's POM manages every pinned module at the pin and holds no `strictly`.",
            "why": "The framework's tests read an umbrella's module metadata and not its POM, whose `dependencyManagement` block carries the pins to a Maven consumer.",
            "when": "Quality Review 1 fixes",
            "ref": "eef6b7c",
            "link": "final-implementation.md#two-cases-of-releasablemetadataintegrationtest-stay-in-the-end-to-end-tests"
          }
        ],
        "files": [
          "bottools/build.gradle.kts",
          "build-logic/src/main/kotlin/JavaFloorScan.kt",
          "build-logic/src/main/kotlin/LoggingBackendScan.kt",
          "build-logic/src/main/kotlin/ReleasableMetadataScan.kt",
          "build-logic/src/main/kotlin/UmbrellaJarScan.kt",
          "build-logic/src/main/kotlin/VerifyJavaFloor.kt",
          "build-logic/src/main/kotlin/VerifyNoLoggingBackend.kt",
          "build-logic/src/main/kotlin/VerifyReleasableMetadata.kt",
          "build-logic/src/main/kotlin/VerifyUmbrellaJavadocJar.kt",
          "build-logic/src/main/kotlin/VerifyUmbrellaSourcesJar.kt",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/RootScriptsAgreementGatingTest.kt",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/e2e/bottools/buildlogic/StrictPinConsumerEndToEndTest.kt",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/buildlogic/ConfigurationCacheReuseNonFunctionalTest.kt"
        ],
        "tests": "`StrictPinConsumerEndToEndTest` (7 cases), `ConfigurationCacheReuseNonFunctionalTest` (7) and `RootScriptsAgreementGatingTest` (19) pass, and `./gradlew build` runs the checks on the real files.",
        "commits": [
          "eef6b7c"
        ],
        "link": "final-implementation.md#four-cases-more-than-the-plans-list"
      }
    },
    {
      "id": "extension-marker",
      "group": "Code",
      "name": "The `@SupportedExtension` marker",
      "system": "build-and-ci-skeleton",
      "where": "`bottools-core`: `com.spartanlabs.bottools.annotation`",
      "gap": {
        "kind": "debt",
        "summary": "The library declares a marker of its own that the organization now publishes. `markers-core` holds `com.spartanlabs.annotation.SupportedExtension`, and two public types here carry the library's copy instead. The first release fixes the marker's package for consumers, so the change costs them nothing only before it. The two experimental markers stay the library's own.",
        "evidence": [
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/annotation/SupportedExtension.kt:20` — the library's own declaration",
          "`bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/TextCodec.kt:48` — one of its two uses; the other is `TextParser.kt:30`",
          "`bottools-core/api/bottools-core.api:7` — the marker in the public API dump"
        ],
        "source": "#89; the roadmap of #94, §6 and §8",
        "link": "../94-bottools-and-magicbot/architecture.md#6-interactions"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The seams carry `com.spartanlabs.annotation.SupportedExtension` from `markers-core` 1.0.0.",
            "ref": "plan.md#the-supportedextension-marker",
            "excerpt": {
              "ref": "plan.md#the-supportedextension-marker",
              "heading": "The `@SupportedExtension` marker",
              "paragraph": "The marker is `com.spartanlabs.annotation.SupportedExtension` from `io.github.spartanlaboratories:markers-core:1.0.0`, an `api` dependency of `bottools-core`. It has the targets, the `BINARY` retention and the `@MustBeDocumented` of the annotation it replaces. That annotation, its test and its three dump lines go.",
              "hash": "e123b514f790"
            }
          },
          {
            "text": "`markers-core` is an `api` dependency of `bottools-core`.",
            "ref": "plan.md#the-supportedextension-marker",
            "excerpt": {
              "ref": "plan.md#the-supportedextension-marker",
              "heading": "The `@SupportedExtension` marker",
              "paragraph": "The marker is `com.spartanlabs.annotation.SupportedExtension` from `io.github.spartanlaboratories:markers-core:1.0.0`, an `api` dependency of `bottools-core`. It has the targets, the `BINARY` retention and the `@MustBeDocumented` of the annotation it replaces. That annotation, its test and its three dump lines go.",
              "hash": "e123b514f790"
            }
          },
          {
            "text": "The library's own annotation is deleted, with no alias.",
            "ref": "plan.md#the-supportedextension-marker",
            "excerpt": {
              "ref": "plan.md#the-supportedextension-marker",
              "heading": "The `@SupportedExtension` marker",
              "paragraph": "The marker is `com.spartanlabs.annotation.SupportedExtension` from `io.github.spartanlaboratories:markers-core:1.0.0`, an `api` dependency of `bottools-core`. It has the targets, the `BINARY` retention and the `@MustBeDocumented` of the annotation it replaces. That annotation, its test and its three dump lines go.",
              "hash": "e123b514f790"
            }
          }
        ],
        "defense": "Two public types carry the marker, and the first release fixes its class for consumers. Nothing is published yet, so the change breaks no one now. The dependency is `api` because the annotation stands on public declarations.",
        "steps": [
          {
            "id": "dependency",
            "what": "Bring `markers-core` 1.0.0 to `bottools-core` as an `api` dependency.",
            "files": [
              "gradle/libs.versions.toml",
              "bottools-core/build.gradle.kts",
              "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/RootScriptsAgreementGatingTest.kt"
            ],
            "check": "`./gradlew -p build-logic gatingTest`",
            "link": "plan.md#stage-shared-marker"
          },
          {
            "id": "seams",
            "what": "Mark `TextParser` and `TextCodec` with the organization's annotation, and delete the library's own with its test.",
            "files": [
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/TextParser.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/TextCodec.kt",
              "bottools-core/src/main/kotlin/com/spartanlabs/bottools/annotation/SupportedExtension.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextParserTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecTest.kt",
              "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/annotation/SupportedExtensionTest.kt"
            ],
            "check": "`./gradlew :bottools-core:build`",
            "link": "plan.md#stage-shared-marker"
          },
          {
            "id": "dump",
            "what": "Make the core's API dump again.",
            "files": [
              "bottools-core/api/bottools-core.api"
            ],
            "check": "the dump differs from the baseline's by the old marker's three lines alone",
            "link": "plan.md#acceptance"
          },
          {
            "id": "comparison",
            "what": "Compile a consumer on Kotlin 2.4.21 against the published files, also where it marks an interface of its own.",
            "check": "the consumer, in a build outside the checkout, compiles",
            "link": "plan.md#acceptance"
          }
        ],
        "tests": [
          "component — `TextParserTest` and `TextCodecTest`: the two seams carry the organization's marker",
          "gating — `RootScriptsAgreementGatingTest`: the version of `markers-core` is the planned one",
          "once, by hand or script — a consumer on Kotlin 2.4.21 compiles against the published files"
        ],
        "risks": [
          "From the first release the marker's class on the two seams and the `api` dependency are fixed for good",
          "The API reference no longer explains the marker: its page goes, and its name on the two seams is plain text. The README says what it marks"
        ],
        "source": "plan.md, The `@SupportedExtension` marker; Stage `shared-marker`; consequences.md §1 and §5",
        "link": "plan.md#the-supportedextension-marker"
      },
      "options": [
        {
          "id": "markers-core-api",
          "name": "The organization's marker, as an `api` dependency",
          "verdict": "accepted",
          "signature": "api(\"io.github.spartanlaboratories:markers-core:1.0.0\")",
          "link": "plan.md#the-supportedextension-marker",
          "summary": "It has the same targets, the same `BINARY` retention and the same `@MustBeDocumented` as the annotation it replaces.",
          "source": "plan.md, The `@SupportedExtension` marker"
        },
        {
          "id": "deprecated-alias",
          "name": "A deprecated `typealias` under the old name",
          "why": "Nothing is published, so no one uses the name.",
          "verdict": "declined",
          "link": "plan.md#the-supportedextension-marker",
          "source": "plan.md, The `@SupportedExtension` marker"
        },
        {
          "id": "implementation-or-compile-only",
          "name": "`markers-core` as `implementation` or `compileOnly`",
          "why": "The annotation stands on public declarations, and a consumer may mark seams of its own with it.",
          "verdict": "declined",
          "link": "plan.md#the-supportedextension-marker",
          "source": "plan.md, The `@SupportedExtension` marker"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`TextParser` and `TextCodec` carry the organization's `@SupportedExtension` from `markers-core` 1.0.0.",
            "state": "as-planned"
          },
          {
            "text": "`markers-core` became an `api` dependency of `bottools-core`. A consumer on Kotlin 2.4.21, outside the checkout, compiled and ran against the published files, with an interface of its own marked `@SupportedExtension`.",
            "state": "as-planned"
          },
          {
            "text": "The library's own annotation was deleted with its test class. The API dumps lost its three lines and nothing else, and no use of the old name is left.",
            "state": "as-planned"
          }
        ],
        "files": [
          "gradle/libs.versions.toml",
          "bottools-core/build.gradle.kts",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/TextParser.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/text/TextCodec.kt",
          "bottools-core/src/main/kotlin/com/spartanlabs/bottools/annotation/SupportedExtension.kt",
          "bottools-core/api/bottools-core.api",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextParserTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecTest.kt",
          "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/annotation/SupportedExtensionTest.kt"
        ],
        "tests": "`TextParserTest` (5 cases), `TextCodecTest` (8) and `RootScriptsAgreementGatingTest` (19) pass.",
        "commits": [
          "eef6b7c",
          "5cedb17"
        ],
        "link": "final-implementation.md"
      }
    },
    {
      "id": "fixtures-skip",
      "group": "Code",
      "name": "The skip that keeps test fixtures unpublished",
      "system": "build-and-ci-skeleton",
      "where": "`bottools.published-library` · `VerifyNoPublishedTestFixtures.kt`",
      "gap": {
        "kind": "risk",
        "summary": "The framework does not keep test fixtures out of publication. The skip of the three fixtures variants and `verifyNoPublishedTestFixtures`, both from #65, therefore stay here and have to work on top of the framework's publishing plugin. The skip depends on running after the publish plugin's own step, and that it works on the framework's plugin is still an assumption of the roadmap.",
        "evidence": [
          "`build-logic/src/main/kotlin/bottools.published-library.gradle.kts:71` — the skip, by the names of the three variants",
          "`build-logic/src/main/kotlin/bottools.published-library.gradle.kts:68` — why its place in the order matters",
          "`bottools-core/build.gradle.kts:3` — `bottools-core` has test fixtures",
          "`../94-bottools-and-magicbot/architecture.md` §3, A3 — the roadmap assumes that the skip works there, and says what follows if it does not"
        ],
        "source": "#89, What stays here; the roadmap of #94, §3",
        "link": "../94-bottools-and-magicbot/architecture.md#3-assumptions"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The skip of the three test-fixtures variants stays, on top of the framework's publishing plugin.",
            "ref": "plan.md#the-skip-that-keeps-test-fixtures-unpublished",
            "excerpt": {
              "ref": "plan.md#the-skip-that-keeps-test-fixtures-unpublished",
              "heading": "The skip that keeps test fixtures unpublished",
              "paragraph": "The skip of the three variants and `verifyNoPublishedTestFixtures` stand on top of the framework's publishing plugin, their code unchanged, after the convention's `configure(KotlinJvm(…))`, so that the third variant exists when the skip runs. This confirms the roadmap's assumption A3 with that one adjustment.",
              "hash": "be39fe1efee6"
            }
          },
          {
            "text": "The convention makes the publication itself, so that the fixtures' sources variant exists when the skip runs.",
            "ref": "plan.md#the-skip-that-keeps-test-fixtures-unpublished",
            "excerpt": {
              "ref": "plan.md#the-skip-that-keeps-test-fixtures-unpublished",
              "heading": "The skip that keeps test fixtures unpublished",
              "paragraph": "The skip of the three variants and `verifyNoPublishedTestFixtures` stand on top of the framework's publishing plugin, their code unchanged, after the convention's `configure(KotlinJvm(…))`, so that the third variant exists when the skip runs. This confirms the roadmap's assumption A3 with that one adjustment.",
              "hash": "be39fe1efee6"
            }
          },
          {
            "text": "`verifyNoPublishedTestFixtures` stays unchanged.",
            "ref": "plan.md#the-skip-that-keeps-test-fixtures-unpublished",
            "excerpt": {
              "ref": "plan.md#the-skip-that-keeps-test-fixtures-unpublished",
              "heading": "The skip that keeps test fixtures unpublished",
              "paragraph": "The skip of the three variants and `verifyNoPublishedTestFixtures` stand on top of the framework's publishing plugin, their code unchanged, after the convention's `configure(KotlinJvm(…))`, so that the third variant exists when the skip runs. This confirms the roadmap's assumption A3 with that one adjustment.",
              "hash": "be39fe1efee6"
            }
          }
        ],
        "defense": "The framework does not keep test fixtures out of a publication, so the skip and its check stay the library's own until #17 publishes them. This settles the roadmap's assumption that the skip works on top of the framework's plugin, with one adjustment: the convention makes the publication before the skip runs.",
        "steps": [
          {
            "id": "convention",
            "what": "Make the publication in the convention, before the skip of the three variants, whose code stays.",
            "files": [
              "build-logic/src/main/kotlin/bottools.published-library.gradle.kts"
            ],
            "check": "`./gradlew build` and `./gradlew -p build-logic test integrationTest e2eTest nonfunctionalTest`",
            "link": "plan.md#build-logicsrcmainkotlinbottoolspublished-librarygradlekts"
          },
          {
            "id": "own-tests",
            "what": "Run the proofs of the skip and of the check on the framework's publication.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/TestFixturesSkipIntegrationTest.kt",
              "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/VerifyNoPublishedTestFixturesIntegrationTest.kt",
              "build-logic/src/test/kotlin/com/spartanlabs/testing/support/bottools/buildlogic/SampleProject.kt"
            ],
            "check": "`./gradlew -p build-logic integrationTest`",
            "link": "plan.md#the-builds-own-tests-what-stays"
          },
          {
            "id": "comparison",
            "what": "Compare the published files with the baseline's: none is added and none is missing.",
            "check": "each published file is compared with the baseline's, made with `./gradlew publishToMavenLocal` in both checkouts",
            "link": "plan.md#acceptance"
          }
        ],
        "tests": [
          "integration — `TestFixturesSkipIntegrationTest` and `VerifyNoPublishedTestFixturesIntegrationTest`: the skip and the check on top of the framework's publication",
          "gating — `BuildLogicPluginsGatingTest`: the publication is made before the skip, and the check is wired",
          "e2e — `PublishToMavenLocalEndToEndTest`: a module with test fixtures and one without are published",
          "component — `VerifyNoPublishedTestFixturesComponentTest`, unchanged"
        ],
        "risks": [
          "The skip depends on where it stands: before the publication is made it misses the fixtures' sources, and the check then fails the build"
        ],
        "source": "plan.md, The skip that keeps test fixtures unpublished; Facts about the framework and the tools",
        "link": "plan.md#the-skip-that-keeps-test-fixtures-unpublished"
      },
      "options": [
        {
          "id": "skip-after-configure",
          "name": "Today's skip after the convention's own `configure(KotlinJvm(…))`",
          "verdict": "accepted",
          "link": "plan.md#the-skip-that-keeps-test-fixtures-unpublished",
          "summary": "The convention's own call makes the publication, so all three fixtures variants exist when the skip runs.",
          "source": "plan.md, The skip that keeps test fixtures unpublished"
        },
        {
          "id": "skip-alone",
          "name": "Today's skip with no `configure` before it",
          "why": "The fixtures' sources would be published, and the check would fail the build.",
          "verdict": "declined",
          "link": "plan.md#the-skip-that-keeps-test-fixtures-unpublished",
          "summary": "The framework makes a module's publication only after its script has run, so the fixtures' sources variant does not exist yet when the skip runs.",
          "source": "plan.md, The skip that keeps test fixtures unpublished"
        },
        {
          "id": "skip-after-evaluate",
          "name": "A skip in the convention's own `afterEvaluate`",
          "why": "It would rest on the order of the framework's inner actions.",
          "verdict": "declined",
          "link": "plan.md#the-skip-that-keeps-test-fixtures-unpublished",
          "summary": "It keeps the three variants out as well.",
          "source": "plan.md, The skip that keeps test fixtures unpublished"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The skip of the three variants stands in the convention with its code unchanged, on top of the framework's publishing plugin.",
            "state": "as-planned"
          },
          {
            "text": "The convention makes the publication itself, with `configure(KotlinJvm(…))`, before the skip.",
            "state": "as-planned"
          },
          {
            "text": "`verifyNoPublishedTestFixtures` was left unchanged, and still runs on `check` and before every publication.",
            "state": "as-planned"
          }
        ],
        "files": [
          "build-logic/src/main/kotlin/bottools.published-library.gradle.kts",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/VerifyNoPublishedTestFixturesIntegrationTest.kt",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/support/bottools/buildlogic/SampleProject.kt"
        ],
        "tests": "`TestFixturesSkipIntegrationTest` (7 cases), `VerifyNoPublishedTestFixturesIntegrationTest` (6), `VerifyNoPublishedTestFixturesComponentTest` (15), `BuildLogicPluginsGatingTest` (6) and `PublishToMavenLocalEndToEndTest` (4) pass.",
        "verified": "The published set holds the same files as the baseline's, none added and none missing.",
        "commits": [
          "eef6b7c"
        ],
        "link": "final-implementation.md"
      }
    },
    {
      "id": "root-reference",
      "group": "Code",
      "name": "The root's API reference and its check",
      "system": "build-and-ci-skeleton",
      "where": "`build.gradle.kts`",
      "gap": {
        "kind": "risk",
        "summary": "The root's aggregated API reference has no counterpart in the framework. It keeps its theme and `verifyDocsAggregate`, and takes both framework plugins with `apply false`. The reference comes out empty, with a build that still passes, when the Kotlin plugin is missing from the root's class path, so the check has to hold through the move.",
        "evidence": [
          "`build.gradle.kts:11` — the plugins of the root: Dokka applied, the two Kotlin plugins with `apply false`",
          "`build.gradle.kts:45` — `verifyDocsAggregate`, the check for an empty module",
          "`build.gradle.kts:23` — the list of feature modules, written out because the root applies no convention"
        ],
        "source": "#89, Proposed work and What stays here; the roadmap of #94, §7.1",
        "link": "../94-bottools-and-magicbot/architecture.md#71-the-build-frameworks-roadmap"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The aggregated API reference, its theme block and `verifyDocsAggregate` stay in the root script.",
            "ref": "plan.md#the-roots-api-reference-and-its-check",
            "excerpt": {
              "ref": "plan.md#the-roots-api-reference-and-its-check",
              "heading": "The root's API reference and its check",
              "paragraph": "The aggregate, its theme block and `verifyDocsAggregate` stay. The root names both framework plugins with `apply false`, so that it shares one classloader with the modules, and names Dokka through the catalog. Its own `repositories` block goes.",
              "hash": "1fea1efe9e3f"
            }
          },
          {
            "text": "The root names both framework plugins with `apply false`, so that it shares one classloader with the modules.",
            "ref": "plan.md#the-roots-api-reference-and-its-check",
            "excerpt": {
              "ref": "plan.md#the-roots-api-reference-and-its-check",
              "heading": "The root's API reference and its check",
              "paragraph": "The aggregate, its theme block and `verifyDocsAggregate` stay. The root names both framework plugins with `apply false`, so that it shares one classloader with the modules, and names Dokka through the catalog. Its own `repositories` block goes.",
              "hash": "1fea1efe9e3f"
            }
          }
        ],
        "defense": "The framework has no counterpart of the aggregated reference yet. Without both plugin lines at the root, Dokka renders every module empty and still passes, so the check stays, and the end-to-end test proves that it fails then.",
        "steps": [
          {
            "id": "modules",
            "what": "Name both framework plugins at the root with `apply false`, take Dokka from the catalog, and drop the root's `repositories` block.",
            "files": [
              "build.gradle.kts"
            ],
            "check": "`./gradlew build` and `./gradlew -p build-logic test integrationTest e2eTest nonfunctionalTest`",
            "link": "plan.md#buildgradlekts-root"
          },
          {
            "id": "own-tests",
            "what": "Prove that without the two plugin lines the aggregate passes and its check fails.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/e2e/bottools/buildlogic/DokkaAggregationEndToEndTest.kt"
            ],
            "check": "`./gradlew -p build-logic e2eTest`",
            "link": "plan.md#the-builds-own-tests-what-stays"
          }
        ],
        "tests": [
          "e2e — `DokkaAggregationEndToEndTest`: without the framework's two plugins at the root the aggregate succeeds and the aggregate check fails",
          "gating — `RootScriptsAgreementGatingTest`: no build script declares a repository",
          "nonfunctional — `HeaderStylesheetNonFunctionalTest`, unchanged: it reads the style sheet"
        ],
        "risks": [
          "A missing theme file fails the root's pages and no longer a module's",
          "Every module's pages take each style sheet of `docs/dokka/styles` and each file of `docs/brand`, a new one included"
        ],
        "source": "plan.md, The root's API reference and its check; Facts about the framework and the tools; Risks and edge cases",
        "link": "plan.md#the-roots-api-reference-and-its-check"
      },
      "options": [
        {
          "id": "aggregate-stays",
          "name": "The root's aggregate, theme and check, with both plugins named at the root",
          "verdict": "accepted",
          "link": "plan.md#the-roots-api-reference-and-its-check",
          "summary": "Dokka is named through the catalog, and the root's own `repositories` block goes.",
          "source": "plan.md, The root's API reference and its check"
        },
        {
          "id": "no-check",
          "name": "The check dropped",
          "why": "Without the two plugin lines the aggregate is empty and the build passes.",
          "verdict": "declined",
          "link": "plan.md#the-roots-api-reference-and-its-check",
          "source": "plan.md, The root's API reference and its check"
        },
        {
          "id": "theme-from-framework",
          "name": "The root's theme taken from the framework",
          "why": "Its publishing plugin themes the modules' pages only.",
          "verdict": "declined",
          "link": "plan.md#the-roots-api-reference-and-its-check",
          "source": "plan.md, The root's API reference and its check"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The aggregated API reference, its theme block and `verifyDocsAggregate` stayed in the root script, and the aggregated index page is as before.",
            "state": "as-planned"
          },
          {
            "text": "The root names both framework plugins with `apply false`. A test shows that without them the aggregate still passes and `verifyDocsAggregate` fails.",
            "state": "as-planned"
          }
        ],
        "files": [
          "build.gradle.kts",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/e2e/bottools/buildlogic/DokkaAggregationEndToEndTest.kt"
        ],
        "tests": "`DokkaAggregationEndToEndTest` (3 cases), `RootScriptsAgreementGatingTest` (19) and `HeaderStylesheetNonFunctionalTest` (2) pass.",
        "commits": [
          "eef6b7c"
        ],
        "link": "final-implementation.md"
      }
    },
    {
      "id": "build-tests",
      "group": "Tests",
      "name": "The build's own tests and the API dumps",
      "system": "build-and-ci-skeleton",
      "where": "`build-logic/src/test` · `bottools-core/api`",
      "gap": {
        "kind": "debt",
        "summary": "The tests of `build-logic` cover the copies as much as what stays. They are 48 classes: those of the conventions and scans the framework provides have no subject left after the move, while those of the skip, the root scripts, the workflows, the strict pins' consumer and the site do. The tests that rest on a moved version have to run again, and the API dumps are made again with the new compiler.",
        "evidence": [
          "`build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/RootScriptsAgreementGatingTest.kt` — keeps the Kotlin pins of the two builds equal and reads `BotToolsBuild`",
          "`build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/KotlinLibraryConventionIntegrationTest.kt:192` — expects Kotlin 2.5.0-RC",
          "`bottools-core/api/bottools-core.api` — the one dump that is not empty",
          "`.github/workflows/ci.yml:96` — the required check that runs these tests"
        ],
        "source": "#89; the roadmap of #94, §4 and §7.1",
        "link": "../94-bottools-and-magicbot/architecture.md#4-non-goals-and-follow-ups"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A test of the build goes only where the framework proves the same thing.",
            "ref": "plan.md#the-builds-own-tests-and-the-api-dumps",
            "excerpt": {
              "ref": "plan.md#the-builds-own-tests-and-the-api-dumps",
              "heading": "The build's own tests and the API dumps",
              "paragraph": "A test goes only where the framework proves the same thing. The harness's samples all apply the one convention. 21 classes that start nested builds become 12. The API dumps are made again and differ by the old marker's three lines.",
              "hash": "fd2e789ae2b3"
            }
          },
          {
            "text": "The tests of this repository's scripts, workflows, skip, check, detekt overrides, strict pins and site stay.",
            "ref": "plan.md#the-builds-own-tests-and-the-api-dumps",
            "excerpt": {
              "ref": "plan.md#the-builds-own-tests-and-the-api-dumps",
              "heading": "The build's own tests and the API dumps",
              "paragraph": "A test goes only where the framework proves the same thing. The harness's samples all apply the one convention. 21 classes that start nested builds become 12. The API dumps are made again and differ by the old marker's three lines.",
              "hash": "fd2e789ae2b3"
            }
          },
          {
            "text": "The API dumps are made again and differ by the old marker's three lines.",
            "ref": "plan.md#the-builds-own-tests-and-the-api-dumps",
            "excerpt": {
              "ref": "plan.md#the-builds-own-tests-and-the-api-dumps",
              "heading": "The build's own tests and the API dumps",
              "paragraph": "A test goes only where the framework proves the same thing. The harness's samples all apply the one convention. 21 classes that start nested builds become 12. The API dumps are made again and differ by the old marker's three lines.",
              "hash": "fd2e789ae2b3"
            }
          }
        ],
        "defense": "A test of the framework belongs in the framework. 23 of the 48 test classes here have nothing of this repository's left to prove; those that stay hold its scripts, its workflows, the skip and its check, the detekt overrides, the strict pins and the site. New gating cases hold what the old classes held by the way, such as the Java floor.",
        "steps": [
          {
            "id": "own-tests",
            "what": "Delete the classes the framework proves, and bring the test harness and the classes that stay to the one convention.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/component/bottools/buildlogic/",
              "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/buildlogic/",
              "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/",
              "build-logic/src/test/kotlin/com/spartanlabs/testing/e2e/bottools/buildlogic/",
              "build-logic/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/buildlogic/",
              "build-logic/src/test/kotlin/com/spartanlabs/testing/support/bottools/buildlogic/"
            ],
            "check": "`./gradlew build` and `./gradlew -p build-logic test integrationTest e2eTest nonfunctionalTest`",
            "link": "plan.md#the-builds-own-tests-what-goes"
          },
          {
            "id": "gating",
            "what": "Write the new agreement cases on the scripts and the convention.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/RootScriptsAgreementGatingTest.kt",
              "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/BuildLogicPluginsGatingTest.kt"
            ],
            "check": "`./gradlew -p build-logic gatingTest`",
            "link": "plan.md#the-gating-tests"
          },
          {
            "id": "dump",
            "what": "Make the core's API dump again.",
            "files": [
              "bottools-core/api/bottools-core.api"
            ],
            "check": "the dump differs from the baseline's by the old marker's three lines alone",
            "link": "plan.md#acceptance"
          },
          {
            "id": "workflow-gating",
            "what": "Hold the release workflow to its new triggers, its one write permission and its modules.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/WorkflowsAgreementGatingTest.kt"
            ],
            "check": "`./gradlew -p build-logic gatingTest`",
            "link": "plan.md#new-gating-cases"
          },
          {
            "id": "builds",
            "what": "Run the build and both test suites whole, once.",
            "check": "`./gradlew build` and `./gradlew -p build-logic test integrationTest e2eTest nonfunctionalTest`",
            "link": "plan.md#acceptance"
          }
        ],
        "tests": [
          "gating — nine new cases in `RootScriptsAgreementGatingTest`, `BuildLogicPluginsGatingTest` and `WorkflowsAgreementGatingTest`",
          "component — `SampleProjectComponentTest`, `JarClassesComponentTest` and `ModuleMetadataComponentTest`: the parts of the harness that stay",
          "deterministic — `BotToolsBuildDeterministicTest`: the five feature modules",
          "`bottools-core`'s `test` — 776 cases, the baseline's 782 less the six of the deleted `SupportedExtensionTest`"
        ],
        "risks": [
          "Gradle, the Kotlin daemon and the nested builds together need several GB, so the runs take few workers and never two builds at once",
          "The nested builds need the network on their first run"
        ],
        "source": "plan.md, The build's own tests and the API dumps; Test plan; Risks and edge cases; consequences.md §2.1",
        "link": "plan.md#the-builds-own-tests-and-the-api-dumps"
      },
      "options": [
        {
          "id": "drop-what-the-framework-proves",
          "name": "Only the tests the framework already proves go",
          "verdict": "accepted",
          "link": "plan.md#the-builds-own-tests-and-the-api-dumps",
          "summary": "Each class that goes is named in the plan beside the framework's class that proves the same thing. Of the 21 classes that start nested builds, 12 stay.",
          "source": "plan.md, The build's own tests and the API dumps"
        },
        {
          "id": "keep-every-test",
          "name": "Every test kept",
          "why": "The classes that go would test the framework again, at several minutes a run.",
          "verdict": "declined",
          "link": "plan.md#the-builds-own-tests-and-the-api-dumps",
          "source": "plan.md, The build's own tests and the API dumps"
        },
        {
          "id": "no-build-tests",
          "name": "`build-logic`'s tests dropped",
          "why": "The skip, its check, the detekt overrides, the workflows and the strict-pin consumer would be unproven, and a required check runs them.",
          "verdict": "declined",
          "link": "plan.md#the-builds-own-tests-and-the-api-dumps",
          "source": "plan.md, The build's own tests and the API dumps"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "changes": [
          {
            "what": "The case of `RootScriptsAgreementGatingTest` on the group and the version writes \"gradle properties\" in its name, where the plan writes `gradle.properties`.",
            "why": "A Kotlin function name in backticks cannot hold a full stop on the JVM. What the case asserts is the plan's.",
            "when": "Implementation, stage `framework-build`",
            "ref": "eef6b7c",
            "link": "final-implementation.md#two-gating-cases-write-gradle-properties-for-the-files-name"
          },
          {
            "what": "Two cases of `ReleasableMetadataIntegrationTest`, a class the plan removes whole, are kept in the end-to-end tests.",
            "why": "The framework does not prove them, and a test goes only where the framework proves the same thing.",
            "when": "Quality Review 1 fixes",
            "ref": "eef6b7c",
            "link": "final-implementation.md#two-cases-of-releasablemetadataintegrationtest-stay-in-the-end-to-end-tests"
          },
          {
            "what": "Four cases are added beyond the plan's list.",
            "why": "Each holds a setting whose loss fails no other test: the umbrella's strict pins and checks, the one group and version, and two lines of the Release workflow. Quality Review 1 asked for them.",
            "when": "Quality Review 1 fixes",
            "link": "final-implementation.md#four-cases-more-than-the-plans-list"
          }
        ],
        "statements": [
          {
            "text": "23 test classes were deleted. Two cases of one of them, `ReleasableMetadataIntegrationTest`, were kept in the end-to-end tests, since the framework does not prove them.",
            "state": "amended",
            "ref": "final-implementation.md#two-cases-of-releasablemetadataintegrationtest-stay-in-the-end-to-end-tests",
            "excerpt": {
              "ref": "final-implementation.md#two-cases-of-releasablemetadataintegrationtest-stay-in-the-end-to-end-tests",
              "heading": "Two cases of `ReleasableMetadataIntegrationTest` stay, in the end-to-end tests",
              "paragraph": "Departs from: `plan.md`, What goes, which removes the class and says that the framework proves its seven cases. · As built: the framework proves five of them. The other two are kept here: · `StrictPinConsumerEndToEndTest`, \"the umbrella's POM manages every pinned module at the pin and holds no strictly\"; · `PublishToMavenLocalEndToEndTest`, \"every module's metadata asks for the standard library at the build's Kotlin version\". The expected version is the one the nested build's own Kotlin plugin reports. · Why: the framework's tests read strict pins in the module metadata alone. None reads the …",
              "hash": "c1326e217dc7"
            }
          },
          {
            "text": "The other 25 classes stayed. They were given the nine gating cases of the plan, and four cases beyond its list.",
            "state": "amended",
            "ref": "final-implementation.md#four-cases-more-than-the-plans-list",
            "excerpt": {
              "ref": "final-implementation.md#four-cases-more-than-the-plans-list",
              "heading": "Four cases more than the plan's list",
              "paragraph": "Departs from: `plan.md`, New gating cases, which lists nine cases, and What stays, where `ConfigurationCacheReuseNonFunctionalTest` keeps its six. · As built: beside those: · `RootScriptsAgreementGatingTest`, \"the umbrella pins every feature module strictly and hands them all to the checks of its pins and its jars\"; · `RootScriptsAgreementGatingTest`, \"no build script sets a group, a version or coordinates\"; · `WorkflowsAgreementGatingTest`, \"no run of the Release workflow cuts off another, and the releases it is given reach the shared workflow\"; · `ConfigurationCacheReuseNonFunctionalTest`, …",
              "hash": "eb2a48dad8fa"
            }
          },
          {
            "text": "The API dumps were made again: that of `bottools-core` lost the old marker's three lines, and no other dump changed.",
            "state": "as-planned"
          }
        ],
        "files": [
          "build-logic/src/test/kotlin/com/spartanlabs/testing/",
          "bottools-core/api/bottools-core.api"
        ],
        "tests": "The whole run at Quality Review 2: 986 tests, none failed.",
        "commits": [
          "eef6b7c",
          "5cedb17",
          "e2d5300"
        ],
        "link": "final-implementation.md#deviations"
      }
    },
    {
      "id": "contributing",
      "group": "Documents",
      "name": "The contributing guide and the texts that name the old build",
      "system": "build-and-ci-skeleton",
      "where": "`CONTRIBUTING.md` · `README.md` · `CHANGELOG.md`",
      "gap": {
        "kind": "debt",
        "summary": "\"Publishing\" in `CONTRIBUTING.md` still tells a person to publish by hand. It also asks for a hand check of the Kotlin version, which the released Kotlin makes needless, and its link to the versioning standard leads nowhere. The Kotlin section, the README and the changelog name the release candidate or the convention plugins. The rule on Dokka's pull request 4628 stays until the Dokka in use carries it.",
        "evidence": [
          "`CONTRIBUTING.md:111` — releases published by hand from the merged default branch",
          "`CONTRIBUTING.md:116` — the hand check of the Kotlin version before a release",
          "`CONTRIBUTING.md:127` — the link to a versioning page that no longer exists; `CHANGELOG.md:6` holds the same link",
          "`CONTRIBUTING.md:104` — the rule that waits for Dokka's pull request 4628",
          "`README.md:38` — the build on the release candidate"
        ],
        "source": "#89; the roadmap of #94, §10.4",
        "link": "../94-bottools-and-magicbot/architecture.md#104-what-changes-in-the-issues-that-exist"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "\"Publishing\" describes the organization's release process, with no publish by hand.",
            "ref": "plan.md#the-contributing-guide-and-the-texts-that-name-the-old-build",
            "excerpt": {
              "ref": "plan.md#the-contributing-guide-and-the-texts-that-name-the-old-build",
              "heading": "The contributing guide and the texts that name the old build",
              "paragraph": "\"Publishing\", \"Versioning\", \"Kotlin\", the module layout and the coding rules in `CONTRIBUTING.md` describe the new build, with `README.md`, `CHANGELOG.md` and the comments in code.",
              "hash": "048b72ae94cd"
            }
          },
          {
            "text": "Of snapshots the guide says that none is published.",
            "ref": "plan.md#contributingmd",
            "excerpt": {
              "ref": "plan.md#contributingmd",
              "heading": "`CONTRIBUTING.md`",
              "paragraph": "Lines 12 to 15, the markers:",
              "hash": "c9dde3a83aff"
            }
          },
          {
            "text": "The rule on Dokka's pull request 4628 goes, since the framework's Dokka carries it.",
            "ref": "plan.md#contributingmd",
            "excerpt": {
              "ref": "plan.md#contributingmd",
              "heading": "`CONTRIBUTING.md`",
              "paragraph": "Lines 12 to 15, the markers:",
              "hash": "c9dde3a83aff"
            }
          },
          {
            "text": "The link under \"Versioning\" leads to the standard again.",
            "ref": "plan.md#contributingmd",
            "excerpt": {
              "ref": "plan.md#contributingmd",
              "heading": "`CONTRIBUTING.md`",
              "paragraph": "Lines 12 to 15, the markers:",
              "hash": "c9dde3a83aff"
            }
          },
          {
            "text": "The README, the changelog and the comments in code describe the new build.",
            "ref": "plan.md#the-contributing-guide-and-the-texts-that-name-the-old-build",
            "excerpt": {
              "ref": "plan.md#the-contributing-guide-and-the-texts-that-name-the-old-build",
              "heading": "The contributing guide and the texts that name the old build",
              "paragraph": "\"Publishing\", \"Versioning\", \"Kotlin\", the module layout and the coding rules in `CONTRIBUTING.md` describe the new build, with `README.md`, `CHANGELOG.md` and the comments in code.",
              "hash": "048b72ae94cd"
            }
          }
        ],
        "defense": "The guide still tells a person to publish by hand and to check the Kotlin version first, and neither holds after the move. It keeps what is this library's own: its modules, its tag and where its version stands. Of snapshots it says what is true today, that none is published.",
        "steps": [
          {
            "id": "contributing",
            "what": "Rewrite the guide's sections on the markers, the module layout, Kotlin, publishing and versioning, and drop the rule on Dokka's pull request 4628.",
            "files": [
              "CONTRIBUTING.md"
            ],
            "check": "the search of the plan's acceptance finds no old version or name",
            "link": "plan.md#contributingmd"
          },
          {
            "id": "readme",
            "what": "Bring the README's lines on the markers, the release candidate and the toolchain up to date.",
            "files": [
              "README.md"
            ],
            "check": "the search of the plan's acceptance finds no old version or name",
            "link": "plan.md#readmemd"
          },
          {
            "id": "changelog",
            "what": "Record the move and the two fixes under `[Unreleased]`, and correct the entries that name the old build.",
            "files": [
              "CHANGELOG.md"
            ],
            "check": "the search of the plan's acceptance finds no old version or name",
            "link": "plan.md#changelogmd"
          },
          {
            "id": "comments",
            "what": "Say in the style sheet's head comment who loads it now.",
            "files": [
              "docs/dokka/styles/dokka-styles.css"
            ],
            "check": "`./gradlew -p build-logic nonfunctionalTest --tests '*HeaderStylesheet*'`",
            "link": "plan.md#docsdokkastylesdokka-stylescss"
          }
        ],
        "tests": [
          "nonfunctional — `HeaderStylesheetNonFunctionalTest`: no rule of the style sheet changes with its comment"
        ],
        "risks": [
          "The list of artifacts that `ci.yml` checks is kept by hand, and the guide says so: no test compares it with the modules",
          "What the guide says of snapshots holds until the roadmap's `snapshots` unit publishes them, and that unit changes it"
        ],
        "source": "plan.md, The contributing guide and the texts that name the old build; Stage `texts`; consequences.md §4 and §5",
        "link": "plan.md#the-contributing-guide-and-the-texts-that-name-the-old-build"
      },
      "options": [
        {
          "id": "rewritten-sections",
          "name": "The guide's sections rewritten for the new build",
          "verdict": "accepted",
          "link": "plan.md#the-contributing-guide-and-the-texts-that-name-the-old-build",
          "summary": "\"Publishing\", \"Versioning\", \"Kotlin\", the module layout and the coding rules describe the new build.",
          "source": "plan.md, The contributing guide and the texts that name the old build"
        },
        {
          "id": "bare-link",
          "name": "A bare link to the organization's pages",
          "why": "None of them names this library's modules, tag and version.",
          "verdict": "declined",
          "link": "plan.md#the-contributing-guide-and-the-texts-that-name-the-old-build",
          "source": "plan.md, The contributing guide and the texts that name the old build"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "files": [
          "CONTRIBUTING.md",
          "README.md",
          "CHANGELOG.md",
          "docs/dokka/styles/dokka-styles.css"
        ],
        "commits": [
          "3da4a10"
        ],
        "link": "final-implementation.md#what-was-built",
        "statements": [
          {
            "text": "\"Publishing\" describes the three steps of a release, the rehearsal here, the organization's publish and the tag, with no publish from a computer.",
            "state": "as-planned"
          },
          {
            "text": "The guide says that no snapshot is published, by hand or by a workflow, and that publishing them is a later step of the roadmap.",
            "state": "as-planned"
          },
          {
            "text": "The rule on Dokka's pull request 4628 has left the guide: the build is on Dokka 2.3.1, which carries it.",
            "state": "as-planned"
          },
          {
            "text": "\"Versioning\" links the organization's versioning standard at its address in SpartanLaboratories/.github.",
            "state": "as-planned"
          },
          {
            "text": "The README, the changelog, the comments in code and the head comment of the API reference's style sheet describe the build on the framework.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "release-workflow",
      "group": "Release",
      "name": "The release workflow",
      "system": "build-and-ci-skeleton",
      "where": "`.github/workflows/release.yml`",
      "gap": {
        "kind": "missing",
        "summary": "The library has no part in the organization's release process yet. `release.yml` only checks a tag that somebody has pushed, and creates nothing, while the process has each library's release workflow call the shared `library-release.yml`, which rehearses a release and makes its tags. The process recognises a module the framework's publishing plugin publishes since SpartanLaboratories/.github#36, so nothing holds this back.",
        "evidence": [
          "`.github/workflows/release.yml:5` — started by a pushed version tag alone",
          "`.github/workflows/release.yml:41` — builds the tag and checks the metadata, with the property `bottools.releaseTag`; the framework's is `spartanBuild.releaseTag`",
          "`build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/WorkflowsAgreementGatingTest.kt` — holds the workflow to the tag trigger and to no write permission"
        ],
        "source": "#89; the roadmap of #94, §10.4",
        "link": "../94-bottools-and-magicbot/architecture.md#104-what-changes-in-the-issues-that-exist"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`release.yml` calls the organization's shared release workflow at `main`.",
            "ref": "plan.md#the-release-workflow",
            "excerpt": {
              "ref": "plan.md#the-release-workflow",
              "heading": "The release workflow",
              "paragraph": "`release.yml` calls `SpartanLaboratories/.github/.github/workflows/library-release.yml@main` as its only `uses`. It rehearses by default, on a pull request that changes the workflow or `gradle.properties`, and by hand for a commit of the default branch. Started with `releases` after the publish, it makes the tag and the GitHub release. The default `modules` are all six.",
              "hash": "65c2a3a8dd6e"
            }
          },
          {
            "text": "It rehearses a release unless it is started with `releases`.",
            "ref": "plan.md#the-release-workflow",
            "excerpt": {
              "ref": "plan.md#the-release-workflow",
              "heading": "The release workflow",
              "paragraph": "`release.yml` calls `SpartanLaboratories/.github/.github/workflows/library-release.yml@main` as its only `uses`. It rehearses by default, on a pull request that changes the workflow or `gradle.properties`, and by hand for a commit of the default branch. Started with `releases` after the publish, it makes the tag and the GitHub release. The default `modules` are all six.",
              "hash": "65c2a3a8dd6e"
            }
          },
          {
            "text": "The tag and the GitHub release are made after the publish.",
            "ref": "plan.md#the-release-workflow",
            "excerpt": {
              "ref": "plan.md#the-release-workflow",
              "heading": "The release workflow",
              "paragraph": "`release.yml` calls `SpartanLaboratories/.github/.github/workflows/library-release.yml@main` as its only `uses`. It rehearses by default, on a pull request that changes the workflow or `gradle.properties`, and by hand for a commit of the default branch. Started with `releases` after the publish, it makes the tag and the GitHub release. The default `modules` are all six.",
              "hash": "65c2a3a8dd6e"
            }
          },
          {
            "text": "Its default modules are all six.",
            "ref": "plan.md#the-release-workflow",
            "excerpt": {
              "ref": "plan.md#the-release-workflow",
              "heading": "The release workflow",
              "paragraph": "`release.yml` calls `SpartanLaboratories/.github/.github/workflows/library-release.yml@main` as its only `uses`. It rehearses by default, on a pull request that changes the workflow or `gradle.properties`, and by hand for a commit of the default branch. Started with `releases` after the publish, it makes the tag and the GitHub release. The default `modules` are all six.",
              "hash": "65c2a3a8dd6e"
            }
          }
        ],
        "defense": "The organization publishes a library in one place, which holds the signing key and the Central account. This repository's part is to rehearse a commit before the publish and to make the tag after it, and the shared workflow does both.",
        "steps": [
          {
            "id": "workflow",
            "what": "Replace the check of a pushed tag with a call of the shared workflow.",
            "files": [
              ".github/workflows/release.yml"
            ],
            "check": "`./gradlew -p build-logic gatingTest`",
            "link": "plan.md#stage-release-workflow"
          },
          {
            "id": "workflow-gating",
            "what": "Check what starts the workflow, that only its calling job may write, and that its default modules are all six.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/WorkflowsAgreementGatingTest.kt"
            ],
            "check": "`./gradlew -p build-logic gatingTest`",
            "link": "plan.md#new-gating-cases"
          }
        ],
        "tests": [
          "gating — `WorkflowsAgreementGatingTest`: the triggers, the one write permission, the default modules, and the one action that is not pinned to a commit",
          "on GitHub — the workflow's rehearsal passes on this change's own pull request, its first run"
        ],
        "risks": [
          "The rehearsal cannot run before the pull request exists. A fault of this repository is fixed in this change, and one of the shared workflow is filed there",
          "The repository's Actions settings have to allow the call of the organization's workflow; if they do not, the setting is changed before the landing",
          "After a change of `release.yml` no workflow can tag an older commit: its tag is then pushed from a computer",
          "The publish, and the tag and release after it, happen first at the first release (#16)"
        ],
        "source": "plan.md, The release workflow; Stage `release-workflow`; Assumptions; Risks and edge cases",
        "link": "plan.md#the-release-workflow"
      },
      "options": [
        {
          "id": "shared-workflow-from-main",
          "name": "The shared workflow, called from `main`",
          "verdict": "accepted",
          "signature": "uses: SpartanLaboratories/.github/.github/workflows/library-release.yml@main",
          "link": "plan.md#the-release-workflow",
          "summary": "The caller has the shape of the framework's own. It runs on a pull request that changes it or `gradle.properties`, and by hand.",
          "source": "plan.md, The release workflow"
        },
        {
          "id": "pinned-commit",
          "name": "The shared workflow pinned to a commit",
          "why": "Each fix there would need a change here, and GitHub lets no workflow tag a commit whose workflow files differ from the default branch's.",
          "verdict": "declined",
          "link": "plan.md#the-release-workflow",
          "source": "plan.md, The release workflow"
        },
        {
          "id": "pushed-tag-check",
          "name": "Today's check of a pushed tag",
          "why": "The tag is made after the publish, when a finding comes too late.",
          "verdict": "declined",
          "link": "plan.md#the-release-workflow",
          "summary": "What `release.yml` does today: it checks a pushed version tag and creates nothing.",
          "source": "plan.md, The release workflow"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "changes": [
          {
            "what": "The case of `WorkflowsAgreementGatingTest` on what starts the workflow writes \"gradle properties\" in its name, where the plan writes `gradle.properties`.",
            "why": "A Kotlin function name in backticks cannot hold a full stop on the JVM. What the case asserts is the plan's.",
            "when": "Implementation, stage `release-workflow`",
            "ref": "e2d5300",
            "link": "final-implementation.md#two-gating-cases-write-gradle-properties-for-the-files-name"
          },
          {
            "what": "`WorkflowsAgreementGatingTest` has a case beyond the plan's list: no run cuts off another, and the `releases` it is given reach the shared workflow.",
            "why": "Without `cancel-in-progress: false` one release can stop another halfway, and without `releases` the workflow only ever rehearses. No other test would fail.",
            "when": "Quality Review 1 fixes",
            "ref": "e2d5300",
            "link": "final-implementation.md#four-cases-more-than-the-plans-list"
          }
        ],
        "statements": [
          {
            "text": "`release.yml` was rewritten as a call of `library-release.yml` in SpartanLaboratories/.github, at `main`.",
            "state": "as-planned"
          },
          {
            "text": "It rehearses on a pull request that changes the workflow or `gradle.properties`, and by hand, unless it is given `releases`. Its first run, the rehearsal on this change's own pull request, passed.",
            "state": "as-planned"
          },
          {
            "text": "Started by hand with `releases`, once the commit is published, it asks the shared workflow for each tag and its GitHub release. A pushed tag no longer starts it.",
            "state": "as-planned"
          },
          {
            "text": "With no `modules` given, it takes the five feature modules and the umbrella.",
            "state": "as-planned"
          }
        ],
        "files": [
          ".github/workflows/release.yml",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/WorkflowsAgreementGatingTest.kt"
        ],
        "tests": "`WorkflowsAgreementGatingTest` (10 cases) passes.",
        "commits": [
          "e2d5300"
        ],
        "link": "final-implementation.md#four-cases-more-than-the-plans-list"
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "The library's build takes the organization's framework in place of its own copies, and what a consumer gets hardly changes. `bottools-core` brings one more dependency, `markers-core`, and its two text seams carry the organization's marker. The POMs' SCM address can be used again. Nothing is published, and the six artifacts stay at `1.0.0-SNAPSHOT`.",
    "release": {
      "bump": "none",
      "version": "1.0.0-SNAPSHOT",
      "unreleased": true,
      "note": "none of the six artifacts has been released: the changes reach consumers with the first release, and nothing is published by this change"
    },
    "none": null,
    "downstream": [
      {
        "who": "The six artifacts",
        "kind": "artifact",
        "system": "build-and-ci-skeleton",
        "effect": "behaviour",
        "summary": "Each POM names the licence `Apache-2.0` and an `https` SCM connection, and asks for `kotlin-stdlib` 2.5.0 in place of the release candidate. The floors stay: Kotlin 2.4.0 or newer, and Java 21.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "`bottools-core` and the umbrella `bottools`",
        "kind": "artifact",
        "system": "build-and-ci-skeleton",
        "effect": "additive",
        "summary": "They bring one more dependency, `io.github.spartanlaboratories:markers-core` 1.0.0, at compile and run time. Nothing compiles against the library yet; MagicBot is to be the first. The sources, the API pages and, in `bottools-core`, the line numbers of two classes differ in small places too, which changes nothing the library does.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "The six modules' own build",
        "kind": "system",
        "system": "build-and-ci-skeleton",
        "effect": "behaviour",
        "summary": "A module without a POM description fails its `check`, the tests' Logback is no longer on the test compile classpath, and the tools' versions come with the framework's. A change of the library's version no longer compiles `build-logic` again.",
        "link": "consequences.md#21-this-repository"
      },
      {
        "who": "The `Release` workflow",
        "kind": "system",
        "system": "build-and-ci-skeleton",
        "effect": "behaviour",
        "summary": "It runs on a pull request that changes `release.yml` or `gradle.properties`, and by hand, and no longer on a pushed tag. Its first run, the rehearsal on this change's pull request, passed for the six modules. The four required checks of `main` keep their names.",
        "link": "consequences.md#22-github"
      },
      {
        "who": "Readers of the API reference",
        "kind": "consumer",
        "system": "build-and-ci-skeleton",
        "effect": "behaviour",
        "summary": "The page of the old annotation went with the merge's deployment, and the \"View source\" links name the default branch as `HEAD`.",
        "link": "consequences.md#22-github"
      },
      {
        "who": "The library's phases (#5 to #15)",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "They are built on the framework from their start. None of them waits for this change.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "The readiness for 1.0.0 (#97) and the release (#16)",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "Both stop waiting for this move. The release finds the version in `gradle.properties`, and a workflow that rehearses it and tags it.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      },
      {
        "who": "SpartanLabsBuildFramework",
        "kind": "repository",
        "system": null,
        "effect": "additive",
        "summary": "Four questions its roadmap kept open until this move are answered: Maven Central serves `markers-core`, the skip works on top of the publishing plugin, no change to the framework is needed beyond 1.0.1, and 12 test classes here still start nested builds.",
        "link": "consequences.md#23-documents-and-boards"
      },
      {
        "who": "MagicBot",
        "kind": "repository",
        "system": null,
        "effect": "additive",
        "summary": "Its skeleton (SpartanLaboratories/MagicBot#2) builds this repository in a composite and takes the framework itself. Whether two versions of the framework hold in one composite stays open.",
        "link": "consequences.md#4-sibling-units-and-neighbouring-issues"
      }
    ],
    "adaptation": [
      {
        "who": "Whoever adds a module",
        "need": "required",
        "system": "build-and-ci-skeleton",
        "summary": "Apply `bottools.published-library` and state the module's POM name and description, by the steps in `CONTRIBUTING.md`.",
        "link": "consequences.md#3-adoption"
      },
      {
        "who": "A module whose tests compile against Logback",
        "need": "required",
        "system": "build-and-ci-skeleton",
        "summary": "Declare it as a test dependency, as `bottools-core` does.",
        "link": "consequences.md#21-this-repository"
      },
      {
        "who": "A new seam of the Supported Extension tier, or one that graduates to it",
        "need": "required",
        "system": "build-and-ci-skeleton",
        "summary": "Mark it with the organization's `@SupportedExtension`.",
        "link": "consequences.md#3-adoption"
      },
      {
        "who": "Whoever moves the framework's version",
        "need": "required",
        "system": "build-and-ci-skeleton",
        "summary": "Change the catalog's line in both settings files. What the release brings, a new finding of detekt included, shows in the same change.",
        "link": "consequences.md#21-this-repository"
      },
      {
        "who": "The repository's owner",
        "need": "none",
        "system": null,
        "summary": "The four required checks keep their names, so the ruleset on `main` stays as it is.",
        "link": "consequences.md#22-github"
      }
    ],
    "api": [
      {
        "surface": "`com.spartanlabs.bottools.annotation.SupportedExtension`",
        "change": "removed",
        "tier": null,
        "extendTier": "closed",
        "system": "build-and-ci-skeleton",
        "summary": "The library's own marker goes, with no alias. The organization's `com.spartanlabs.annotation.SupportedExtension`, from `markers-core`, takes its place. No released version had it.",
        "link": "plan.md#the-supportedextension-marker"
      },
      {
        "surface": "`TextParser` and `TextCodec`",
        "change": "changed",
        "tier": "supported-extension",
        "extendTier": "supported-extension",
        "system": "build-and-ci-skeleton",
        "summary": "They carry the organization's marker in place of the library's own. They stay in the Supported Extension tier, and nothing else of them changes.",
        "link": "consequences.md#1-published-artifacts"
      }
    ],
    "conversion": [],
    "changes": [
      {
        "what": "The sources jars, the API pages and the line numbers of two classes differ in small places that the planned consequences did not name.",
        "why": "The plan's own changes to comments, the newer Dokka and a hash that changes from run to run cause them. None changes what the library does.",
        "when": "Quality Review 1 fixes",
        "ref": "consequences.md#1-published-artifacts",
        "entry": "downstream.1",
        "system": "build-and-ci-skeleton"
      }
    ],
    "source": "consequences.md",
    "link": "consequences.md#1-published-artifacts",
    "dump": {
      "computed": {
        "base": "576a1bd",
        "merge": "92bb51d",
        "from": "git"
      },
      "dumps": [
        {
          "path": "bottools-core/api/bottools-core.api",
          "module": "bottools-core",
          "changed": true,
          "before": {
            "lines": 769,
            "classes": 86,
            "members": 511
          },
          "after": {
            "lines": 766,
            "classes": 85,
            "members": 511
          },
          "classes": {
            "added": [],
            "removed": [
              "SupportedExtension"
            ]
          },
          "members": {
            "added": 0,
            "removed": []
          },
          "addedKinds": {},
          "seams": []
        },
        {
          "path": "bottools-data-sqlite/api/bottools-data-sqlite.api",
          "module": "bottools-data-sqlite",
          "changed": false,
          "before": {
            "lines": 0,
            "classes": 0,
            "members": 0
          },
          "after": {
            "lines": 0,
            "classes": 0,
            "members": 0
          },
          "classes": {
            "added": [],
            "removed": []
          },
          "members": {
            "added": 0,
            "removed": []
          },
          "addedKinds": {},
          "seams": []
        },
        {
          "path": "bottools-http/api/bottools-http.api",
          "module": "bottools-http",
          "changed": false,
          "before": {
            "lines": 0,
            "classes": 0,
            "members": 0
          },
          "after": {
            "lines": 0,
            "classes": 0,
            "members": 0
          },
          "classes": {
            "added": [],
            "removed": []
          },
          "members": {
            "added": 0,
            "removed": []
          },
          "addedKinds": {},
          "seams": []
        },
        {
          "path": "bottools-plugins/api/bottools-plugins.api",
          "module": "bottools-plugins",
          "changed": false,
          "before": {
            "lines": 0,
            "classes": 0,
            "members": 0
          },
          "after": {
            "lines": 0,
            "classes": 0,
            "members": 0
          },
          "classes": {
            "added": [],
            "removed": []
          },
          "members": {
            "added": 0,
            "removed": []
          },
          "addedKinds": {},
          "seams": []
        },
        {
          "path": "bottools-stats/api/bottools-stats.api",
          "module": "bottools-stats",
          "changed": false,
          "before": {
            "lines": 0,
            "classes": 0,
            "members": 0
          },
          "after": {
            "lines": 0,
            "classes": 0,
            "members": 0
          },
          "classes": {
            "added": [],
            "removed": []
          },
          "members": {
            "added": 0,
            "removed": []
          },
          "addedKinds": {},
          "seams": []
        },
        {
          "path": "bottools/api/bottools.api",
          "module": "bottools",
          "changed": false,
          "before": {
            "lines": 0,
            "classes": 0,
            "members": 0
          },
          "after": {
            "lines": 0,
            "classes": 0,
            "members": 0
          },
          "classes": {
            "added": [],
            "removed": []
          },
          "members": {
            "added": 0,
            "removed": []
          },
          "addedKinds": {},
          "seams": []
        }
      ]
    }
  },
  "tests": {
    "base": "576a1bd",
    "updated": "2026-12-27T23:32:59Z",
    "added": [],
    "amended": [
      {
        "class": "ConfigPropertiesTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/ConfigPropertiesTest.kt",
        "tests": 4,
        "stage": "framework-build",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T23:05:36Z"
        }
      },
      {
        "class": "ConfigReadTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/config/ConfigReadTest.kt",
        "tests": 12,
        "stage": "framework-build",
        "result": {
          "state": "passed",
          "passed": 12,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T23:05:36Z"
        }
      },
      {
        "class": "TextCodecsListDeterministicTest",
        "module": "bottools-core",
        "testSet": "deterministic",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/text/TextCodecsListDeterministicTest.kt",
        "tests": 6,
        "stage": "framework-build",
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T23:05:36Z"
        }
      },
      {
        "class": "ConfigFilesIntegrationTest",
        "module": "bottools-core",
        "testSet": "integration",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/config/ConfigFilesIntegrationTest.kt",
        "tests": 7,
        "stage": "framework-build",
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T23:05:36Z"
        }
      },
      {
        "class": "EventLogOutputIntegrationTest",
        "module": "bottools-core",
        "testSet": "integration",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/logging/EventLogOutputIntegrationTest.kt",
        "tests": 4,
        "stage": "framework-build",
        "rows": [
          "framework-pins"
        ],
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T23:05:36Z"
        }
      },
      {
        "class": "EventLogNonFunctionalTest",
        "module": "bottools-core",
        "testSet": "nonfunctional",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/logging/EventLogNonFunctionalTest.kt",
        "tests": 4,
        "stage": "framework-build",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T23:05:36Z"
        }
      },
      {
        "class": "JarClassesComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/bottools/buildlogic/JarClassesComponentTest.kt",
        "tests": 2,
        "stage": "framework-build",
        "rows": [
          "build-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T23:05:36Z"
        }
      },
      {
        "class": "ModuleMetadataComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/bottools/buildlogic/ModuleMetadataComponentTest.kt",
        "tests": 4,
        "stage": "framework-build",
        "rows": [
          "build-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T23:05:36Z"
        }
      },
      {
        "class": "SampleProjectComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/bottools/buildlogic/SampleProjectComponentTest.kt",
        "tests": 4,
        "stage": "framework-build",
        "rows": [
          "build-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T23:05:36Z"
        }
      },
      {
        "class": "BotToolsBuildDeterministicTest",
        "module": "build-logic",
        "testSet": "deterministic",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/buildlogic/BotToolsBuildDeterministicTest.kt",
        "tests": 1,
        "stage": "framework-build",
        "rows": [
          "build-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T23:05:36Z"
        }
      },
      {
        "class": "DokkaAggregationEndToEndTest",
        "module": "build-logic",
        "testSet": "e2e",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/e2e/bottools/buildlogic/DokkaAggregationEndToEndTest.kt",
        "tests": 3,
        "stage": "framework-build",
        "rows": [
          "root-reference"
        ],
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T23:05:36Z"
        }
      },
      {
        "class": "IncludedBuildEndToEndTest",
        "module": "build-logic",
        "testSet": "e2e",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/e2e/bottools/buildlogic/IncludedBuildEndToEndTest.kt",
        "tests": 2,
        "stage": "framework-build",
        "rows": [
          "library-convention"
        ],
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T23:05:36Z"
        }
      },
      {
        "class": "PublishToMavenLocalEndToEndTest",
        "module": "build-logic",
        "testSet": "e2e",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/e2e/bottools/buildlogic/PublishToMavenLocalEndToEndTest.kt",
        "tests": 4,
        "stage": "Quality Review 1 fixes",
        "rows": [
          "publication",
          "fixtures-skip"
        ],
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-27T23:32:59Z"
        }
      },
      {
        "class": "StrictPinConsumerEndToEndTest",
        "module": "build-logic",
        "testSet": "e2e",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/e2e/bottools/buildlogic/StrictPinConsumerEndToEndTest.kt",
        "tests": 7,
        "stage": "Quality Review 1 fixes",
        "rows": [
          "output-checks"
        ],
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-27T23:32:59Z"
        }
      },
      {
        "class": "BuildLogicPluginsGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/BuildLogicPluginsGatingTest.kt",
        "tests": 6,
        "stage": "framework-build",
        "rows": [
          "library-convention",
          "fixtures-skip",
          "build-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T23:05:36Z"
        }
      },
      {
        "class": "RootScriptsAgreementGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/RootScriptsAgreementGatingTest.kt",
        "tests": 19,
        "stage": "Quality Review 1 fixes",
        "rows": [
          "framework-pins",
          "publication",
          "output-checks",
          "extension-marker",
          "root-reference",
          "build-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 19,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-27T23:32:59Z"
        }
      },
      {
        "class": "DetektForbiddenImportIntegrationTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektForbiddenImportIntegrationTest.kt",
        "tests": 7,
        "stage": "framework-build",
        "rows": [
          "framework-pins"
        ],
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T23:05:36Z"
        }
      },
      {
        "class": "DetektForbiddenMethodCallIntegrationTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektForbiddenMethodCallIntegrationTest.kt",
        "tests": 7,
        "stage": "framework-build",
        "rows": [
          "framework-pins"
        ],
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T23:05:36Z"
        }
      },
      {
        "class": "DetektLoosenedRulesIntegrationTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektLoosenedRulesIntegrationTest.kt",
        "tests": 8,
        "stage": "framework-build",
        "rows": [
          "framework-pins"
        ],
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T23:05:36Z"
        }
      },
      {
        "class": "DetektSuspendFunSwallowedCancellationIntegrationTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektSuspendFunSwallowedCancellationIntegrationTest.kt",
        "tests": 10,
        "stage": "framework-build",
        "rows": [
          "framework-pins"
        ],
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T23:05:36Z"
        }
      },
      {
        "class": "DetektTestFixturesExemptionsIntegrationTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/DetektTestFixturesExemptionsIntegrationTest.kt",
        "tests": 5,
        "stage": "framework-build",
        "rows": [
          "framework-pins"
        ],
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T23:05:36Z"
        }
      },
      {
        "class": "VerifyNoPublishedTestFixturesIntegrationTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/VerifyNoPublishedTestFixturesIntegrationTest.kt",
        "tests": 6,
        "stage": "framework-build",
        "rows": [
          "fixtures-skip"
        ],
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T23:05:36Z"
        }
      },
      {
        "class": "ConfigurationCacheReuseNonFunctionalTest",
        "module": "build-logic",
        "testSet": "nonfunctional",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/nonfunctional/bottools/buildlogic/ConfigurationCacheReuseNonFunctionalTest.kt",
        "tests": 7,
        "stage": "Quality Review 1 fixes",
        "rows": [
          "library-convention",
          "output-checks"
        ],
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-27T23:32:59Z"
        }
      },
      {
        "class": "TextParserTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextParserTest.kt",
        "tests": 5,
        "stage": "shared-marker",
        "rows": [
          "extension-marker"
        ],
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T23:05:36Z"
        }
      },
      {
        "class": "TextCodecTest",
        "module": "bottools-core",
        "testSet": "component",
        "path": "bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/text/TextCodecTest.kt",
        "tests": 8,
        "stage": "shared-marker",
        "rows": [
          "extension-marker"
        ],
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T23:05:36Z"
        }
      },
      {
        "class": "WorkflowsAgreementGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/WorkflowsAgreementGatingTest.kt",
        "tests": 10,
        "stage": "Quality Review 1 fixes",
        "rows": [
          "build-tests",
          "release-workflow"
        ],
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-27T23:32:59Z"
        }
      }
    ],
    "relevant": [
      {
        "class": "NestedBuildEnvironmentComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T23:05:36Z"
        }
      },
      {
        "class": "TestFixturesScanComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "tests": 11,
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T23:05:36Z"
        }
      },
      {
        "class": "VerifyNoPublishedTestFixturesComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "tests": 15,
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T23:05:36Z"
        },
        "rows": [
          "fixtures-skip"
        ]
      },
      {
        "class": "TestFixturesSkipIntegrationTest",
        "module": "build-logic",
        "testSet": "integration",
        "tests": 7,
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T23:05:36Z"
        },
        "rows": [
          "fixtures-skip"
        ]
      },
      {
        "class": "TestFixturesScanDeterministicTest",
        "module": "build-logic",
        "testSet": "deterministic",
        "tests": 13,
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T23:05:36Z"
        }
      },
      {
        "class": "HeaderStylesheetNonFunctionalTest",
        "module": "build-logic",
        "testSet": "nonfunctional",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T23:05:36Z"
        },
        "rows": [
          "root-reference",
          "contributing"
        ]
      },
      {
        "class": "ProjectSiteAccessibilityNonFunctionalTest",
        "module": "build-logic",
        "testSet": "nonfunctional",
        "tests": 7,
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T23:05:36Z"
        }
      }
    ],
    "other": {
      "byModule": {
        "bottools-core": {
          "gating": {
            "classes": 12,
            "tests": 70
          },
          "component": {
            "classes": 55,
            "tests": 530
          },
          "integration": {
            "classes": 3,
            "tests": 11
          },
          "deterministic": {
            "classes": 23,
            "tests": 92
          },
          "nonfunctional": {
            "classes": 7,
            "tests": 23
          }
        },
        "bottools-data-sqlite": {
          "integration": {
            "classes": 2,
            "tests": 39
          }
        },
        "bottools-stats": {
          "integration": {
            "classes": 1,
            "tests": 1
          }
        }
      }
    }
  },
  "roadmap": null,
  "followUps": [
    {
      "issue": 17,
      "title": "Phase 18 — Published test fixtures for plugin and provider authors (Experimental)",
      "note": "replaces the skip and its check with the framework's own setting for test fixtures; #76, the wording of the check's failure message, goes with the check"
    },
    {
      "issue": 16,
      "title": "Phase 17 — Release 1.0.0 to Maven Central",
      "note": "the first upload: Maven Central validates these files, and the release workflow makes a tag, for the first time"
    },
    {
      "issue": 47,
      "repo": "SpartanLaboratories/.github",
      "title": "Automatic snapshots of a library's default branch",
      "note": "publishes what lands here, and changes what `CONTRIBUTING.md` says of snapshots"
    },
    {
      "issue": 74,
      "title": "Record the system type and adoption state of each system",
      "note": "stays open: the state board can then record a build on the framework, with what stays the library's own"
    },
    {
      "name": "detekt on a release built on Kotlin 2.5.0, or a stable 2.x",
      "note": "stays open from the build skeleton: a later release of the framework brings it"
    },
    {
      "name": "The root's API reference, the umbrella's folded jars, the theme and the shared values",
      "note": "stay here until `roots-adopt`, the last unit of the framework's roadmap, takes them over"
    },
    {
      "name": "The organization's page on Dokka",
      "note": "reworded in SpartanLaboratories/.github: in a build on the framework the publishing plugin applies Dokka and sets the javadoc jar"
    }
  ],
  "documents": [
    {
      "label": "Issue #89",
      "path": "https://github.com/SpartanLaboratories/KotlinBottools/issues/89",
      "note": "the move, what stays in this repository and the order it comes in"
    },
    {
      "label": "Issue #79",
      "path": "https://github.com/SpartanLaboratories/KotlinBottools/issues/79",
      "note": "the POM's dead address, closed with this change"
    },
    {
      "label": "Issue #102",
      "path": "https://github.com/SpartanLaboratories/KotlinBottools/issues/102",
      "note": "the classes `verifyJavaFloor` skips, closed with this change"
    },
    {
      "label": "The order of the work",
      "path": "../94-bottools-and-magicbot/architecture.md#101-the-units-in-order",
      "note": "this change is unit 6 of the roadmap of #94; #16, the first release, waits for it"
    },
    {
      "label": "What the library takes from the framework",
      "path": "../94-bottools-and-magicbot/architecture.md#71-the-build-frameworks-roadmap",
      "note": "what moves, what stays here, and the framework work this change comes after"
    }
  ],
  "notes": {
    "corrections": [
      {
        "what": "A plan stage's opening was recorded at 2026-12-27 21:51:28 UTC: The check of the plan began at this time; the event reached the board later. It is recorded at 21:20:03 UTC.",
        "when": "2026-12-27",
        "retime": {
          "event": "plan-stage",
          "from": "2026-12-27T21:51:28Z",
          "to": "2026-12-27T21:20:03Z"
        }
      },
      {
        "what": "A substage's completion was recorded at 2026-12-27 22:24:35 UTC: The time sent was estimated; this is the clock reading taken when the substage completed. It is recorded at 22:24:26 UTC.",
        "when": "2026-12-27",
        "retime": {
          "event": "step-complete",
          "from": "2026-12-27T22:24:35Z",
          "to": "2026-12-27T22:24:26Z"
        }
      }
    ]
  },
  "links": {
    "workBoard": "../index.html",
    "repoBoard": "../../dashboards/index.html",
    "boards": {
      "text-codecs": "../../dashboards/text-codecs/index.html",
      "logging-events": "../../dashboards/logging-events/index.html"
    }
  },
  "issueBoards": {
    "5": "../1-bottools-consolidation/5-phase-3-command-model/dashboard.html",
    "65": "../1-bottools-consolidation/4-phase-2-core-foundation/65-test-fixtures-packaging/dashboard.html",
    "94": "../94-bottools-and-magicbot/dashboard.html"
  }
}
);
