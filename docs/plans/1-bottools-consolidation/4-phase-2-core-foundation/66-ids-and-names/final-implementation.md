# Ids and validated names: as built

## Deviations

- **`IdsJdaIntegrationTest` implements `ISnowflake` as a SAM lambda** (plan §8.4). The plan has the test implement JDA's
  `ISnowflake` with `override fun getIdLong(): Long` in an object literal; the test builds it as `ISnowflake { idLong }`
  instead. detekt's `ObjectLiteralToLambda` rule rejects an object literal with one method of a Java functional
  interface in test sources, and the lambda is the same single implementation of `getIdLong()`, with `getId()` and
  `getTimeCreated()` left as JDA's defaults.
- **`IdKind` and `NameKind` override `toString()`** (plan §8, Shared support). Each returns `typeName`, so that the
  assertion messages of the tests that iterate `ALL` name the type a failing row belongs to. The plan's constructor
  parameters and `ALL` are as specified.
