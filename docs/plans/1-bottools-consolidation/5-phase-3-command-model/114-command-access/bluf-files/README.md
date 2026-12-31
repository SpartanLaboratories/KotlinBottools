# BLUF files: Who may run a command: the decision, the lock and the grants seam

One page for each file this change touched: what it is, why it is there, where it sits and how it is made. The design is in [the plan](../plan.md).

## Source, build and documents

### Stage 1: The question to a server's grants

- [AccessGrants.kt](src/stage-1/1-AccessGrants.md): `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/access/AccessGrants.kt`
- [AccessRequest.kt](src/stage-1/1-AccessRequest.md): `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/access/AccessRequest.kt`

### Stage 2: What a refusal says

- [bottools-core.api](src/stage-2/2-bottools-core.api.md): `bottools-core/api/bottools-core.api`
- [Access.kt](src/stage-2/2-Access.md): `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/access/Access.kt`
- [Denial.kt](src/stage-2/2-Denial.md): `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/check/Denial.kt`
- [CommandProjection.kt](src/stage-2/2-CommandProjection.md): `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/registration/CommandProjection.kt`

### Stage 3: Who may run a command

- [CHANGELOG.md](src/stage-3/3-CHANGELOG.md): `CHANGELOG.md`
- [CONTRIBUTING.md](src/stage-3/3-CONTRIBUTING.md): `CONTRIBUTING.md`
- [README.md](src/stage-3/3-README.md): `README.md`
- [AccessDecision.kt](src/stage-3/3-AccessDecision.md): `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/check/AccessDecision.kt`
- [Invoker.kt](src/stage-3/3-Invoker.md): `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/check/Invoker.kt`

## Tests

### Stage 1: The question to a server's grants

- [AccessGrantsTest.kt](test/stage-1/1-AccessGrantsTest.md): `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/access/AccessGrantsTest.kt`
- [AccessRequestTest.kt](test/stage-1/1-AccessRequestTest.md): `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/access/AccessRequestTest.kt`

### Stage 2: What a refusal says

- [DenialTest.kt](test/stage-2/2-DenialTest.md): `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/check/DenialTest.kt`
- [DenialTextsDeterministicTest.kt](test/stage-2/2-DenialTextsDeterministicTest.md): `bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/check/DenialTextsDeterministicTest.kt`

### Stage 3: Who may run a command

- [AccessDecisionTest.kt](test/stage-3/3-AccessDecisionTest.md): `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/check/AccessDecisionTest.kt`
- [AccessDecisionDeterministicTest.kt](test/stage-3/3-AccessDecisionDeterministicTest.md): `bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/check/AccessDecisionDeterministicTest.kt`
- [PersonalValueDeterministicTest.kt](test/stage-3/3-PersonalValueDeterministicTest.md): `bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/check/PersonalValueDeterministicTest.kt`
- [AccessGatingTest.kt](test/stage-3/3-AccessGatingTest.md): `bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/command/check/AccessGatingTest.kt`
- [Invokers.kt](test/stage-3/3-Invokers.md): `bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/command/check/Invokers.kt`
