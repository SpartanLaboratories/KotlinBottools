# BLUF files: Registration: Discord's rules as violations, and the projection to JDA's command data

One page for each file this change touched: what it is, why it is there, where it sits and how it is made. The design is in [the plan](../plan.md).

## Source, build and documents

### Stage 1: Texts without the spaces around them

- [CommandNode.kt](src/stage-1/1-CommandNode.md): `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/CommandNode.kt`
- [Choice.kt](src/stage-1/1-Choice.md): `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/Choice.kt`
- [OptionKey.kt](src/stage-1/1-OptionKey.md): `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/OptionKey.kt`
- [OptionSpec.kt](src/stage-1/1-OptionSpec.md): `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/OptionSpec.kt`

### Stage 2: Discord's rules

- [CommandTreeBuilder.kt](src/stage-2/2-CommandTreeBuilder.md): `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/CommandTreeBuilder.kt`
- [CommandViolation.kt](src/stage-2/2-CommandViolation.md): `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/CommandViolation.kt`
- [DefinitionRules.kt](src/stage-2/2-DefinitionRules.md): `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/DefinitionRules.kt`
- [DiscordOptionRules.kt](src/stage-2/2-DiscordOptionRules.md): `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/DiscordOptionRules.kt`
- [DiscordRules.kt](src/stage-2/2-DiscordRules.md): `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/DiscordRules.kt`
- [DiscordTexts.kt](src/stage-2/2-DiscordTexts.md): `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/DiscordTexts.kt`
- [Freeze.kt](src/stage-2/2-Freeze.md): `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/Freeze.kt`
- [OptionValues.kt](src/stage-2/2-OptionValues.md): `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/option/OptionValues.kt`

### Stage 3: The registration data

- [CHANGELOG.md](src/stage-3/3-CHANGELOG.md): `CHANGELOG.md`
- [CONTRIBUTING.md](src/stage-3/3-CONTRIBUTING.md): `CONTRIBUTING.md`
- [README.md](src/stage-3/3-README.md): `README.md`
- [CommandProjection.kt](src/stage-3/3-CommandProjection.md): `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/registration/CommandProjection.kt`

## Tests

### Stage 1: Texts without the spaces around them

- [CommandTreeTest.kt](test/stage-1/1-CommandTreeTest.md): `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/CommandTreeTest.kt`
- [ChoiceTest.kt](test/stage-1/1-ChoiceTest.md): `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/option/ChoiceTest.kt`
- [OptionBindingTest.kt](test/stage-1/1-OptionBindingTest.md): `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/option/OptionBindingTest.kt`
- [OptionKeyTest.kt](test/stage-1/1-OptionKeyTest.md): `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/option/OptionKeyTest.kt`

### Stage 2: Discord's rules

- [DefinitionRulesTest.kt](test/stage-2/2-DefinitionRulesTest.md): `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DefinitionRulesTest.kt`
- [DiscordOptionRulesTest.kt](test/stage-2/2-DiscordOptionRulesTest.md): `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DiscordOptionRulesTest.kt`
- [DiscordRulesTest.kt](test/stage-2/2-DiscordRulesTest.md): `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DiscordRulesTest.kt`
- [DiscordTextsDeterministicTest.kt](test/stage-2/2-DiscordTextsDeterministicTest.md): `bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/definition/DiscordTextsDeterministicTest.kt`
- [Definitions.kt](test/stage-2/2-Definitions.md): `bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/command/definition/Definitions.kt`

### Stage 3: The registration data

- [CommandProjectionTest.kt](test/stage-3/3-CommandProjectionTest.md): `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/registration/CommandProjectionTest.kt`
- [RegistrationJsonDeterministicTest.kt](test/stage-3/3-RegistrationJsonDeterministicTest.md): `bottools-core/src/test/kotlin/com/spartanlabs/testing/deterministic/bottools/command/registration/RegistrationJsonDeterministicTest.kt`
- [RegistrationGatingTest.kt](test/stage-3/3-RegistrationGatingTest.md): `bottools-core/src/test/kotlin/com/spartanlabs/testing/gating/bottools/command/registration/RegistrationGatingTest.kt`
- [DiscordRulesJdaIntegrationTest.kt](test/stage-3/3-DiscordRulesJdaIntegrationTest.md): `bottools-core/src/test/kotlin/com/spartanlabs/testing/integration/bottools/command/definition/DiscordRulesJdaIntegrationTest.kt`
- [Registrations.kt](test/stage-3/3-Registrations.md): `bottools-core/src/test/kotlin/com/spartanlabs/testing/support/bottools/command/registration/Registrations.kt`
- [access.json](test/stage-3/3-access.json.md): `bottools-core/src/test/resources/registration/access.json`
- [groups.json](test/stage-3/3-groups.json.md): `bottools-core/src/test/resources/registration/groups.json`
- [options.json](test/stage-3/3-options.json.md): `bottools-core/src/test/resources/registration/options.json`

### Stage 4: Both styles registered alike

- [DefinitionStylesTest.kt](test/stage-4/4-DefinitionStylesTest.md): `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/definition/DefinitionStylesTest.kt`
