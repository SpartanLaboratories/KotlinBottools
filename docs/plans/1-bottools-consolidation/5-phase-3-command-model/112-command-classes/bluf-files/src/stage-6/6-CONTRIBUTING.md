# CONTRIBUTING.md (stage 6)

## What

The contributing guide states three rules: no new member on an open command class, a test of both styles for each feature, and a property above everything that reads it.

## Why

Each of the three fails a build or a review, so whoever changes the code should find it here first.

## Where

- **Location:** `CONTRIBUTING.md`
- **Integration:** the bullet on `config/detekt/detekt.yml`, two new bullets after it, the table row of `bottools-core`, and the paragraph on the convention.
- **Impact:** documentation only.

## How

```markdown
the call ban, the import ban, the rule on the order of declarations and eleven loosened rules.
`PropertyUsedBeforeDeclaration` fails the build on a property that is read above its declaration, in any source:
Kotlin sets the properties of a class from top to bottom, so declare a property above everything that reads it.
```

```markdown
- An open command class gains no member: `Command`, `GroupCommand`, `LeafCommand`, `GuildLeafCommand` and any later
  base on them. A member added to one can break a subclass that a consumer has already compiled.
  `OpenCommandClassesGatingTest` holds each class's block of the ABI dump and fails on any other line. What commands
  gain goes onto `NodeSettings` or `LeafSettings`, or into a top-level function or an extension. A new open class adds
  its block there; one of another module has such a test of its own.
- A feature that both the builder and a command class can state has its test in `DefinitionStylesTest`, which writes it
  in both styles.
```

- The first text replaces the end of the detekt bullet. The other two bullets follow it.
- The table row gains "the command classes". The paragraph on the convention gains "and the protected members it holds".
