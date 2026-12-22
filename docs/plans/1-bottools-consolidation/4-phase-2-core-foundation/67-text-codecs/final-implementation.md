# The text parsing vocabulary: as built

- **Plan:** [`plan.md`](plan.md).

## Deviations

- **`IdCodecKind` carries a `@Suppress("LongParameterList")`** (plan §8, shared support, `IdCodecKind.kt`). The plan's
  constructor has seven parameters, which detekt's default `LongParameterList` refuses for a constructor in test
  sources. The signature is kept as the plan gives it, and the class carries the suppression with a one-line reason,
  as the plan's §3 allows for a detekt finding on its shapes.
- **`ListCodec` has private helpers beyond `split`, `read` and the escape helper** (plan §6.4, `ListCodec`). Besides
  `split`, `read`, `escapedAt` and `escape`, it has `readAll`, which reads the parts in order, `endItem`, which ends
  one item of the scan, and `join`, which `encode` and `format` share. `split` handles the empty text itself, with no
  wrapper, and the per-part read sits inside `readAll`, so the class stays within detekt's default `TooManyFunctions`
  and every function within `ReturnCount`, `CyclomaticComplexMethod` and `NestedBlockDepth`. The behaviour is the
  plan's.
- **`CodecCase.ALL` has three more rows than the plan's table** (plan §8, shared support, `CodecCase.kt`). A row holds
  one codec, so the unheld values the table gives through a second codec have rows of their own: `long` over `0..9`
  with the unheld `10`, and `enumeration by name, two entries` and `enumeration by wire name, two entries` over `Red`
  and `Green` with the unheld `DarkBlue`. The full-range `long` row and the two three-entry enumeration rows have no
  unheld value.
- **The empty text is not an invalid text of the `list of ints` and `list of enums` rows** (plan §8, shared support,
  `CodecCase.kt`). Their size ranges include `0`, so the empty text is the stored form of the empty list, which both
  rows hold, and it decodes. Every other row lists the empty text as invalid.
- **The rows' near misses are a subset of the deterministic tables** (plan §8, shared support, `CodecCase.kt`). Each
  row's `invalid` holds the empty text where it is invalid, the sentinel and a few near misses of §8.2 that fail both
  `decode` and `parse`; a near miss that `parse` reads (a leading `+`, a mention, a non-ISO duration) is not one of
  them. The full tables stay in the deterministic set.
- **The `TextParser` KDoc sample returns a failure for text that is not a number** (plan §6.1, `TextParser`). The
  plan's sample, `TextParser { Result.success(it.toInt()) }`, throws on such text, against the interface's contract
  that `parse` never throws. The sample is `text.toIntOrNull()?.let { Result.success(it) } ?:
  Result.failure(ValueFormatException("a whole number"))`, so it keeps that contract.
- **The gating set also rejects every row's invalid texts and reads three lenient `parse` forms** (plan §8.3,
  `TextCodecsGatingTest`). Beyond the plan's three cases, `every supplied codec rejects its invalid texts with its
  phrase alone` runs `CodecCase.assertRejectsInvalid` over `CodecCase.ALL`, and `parse reads a mention, a yes-or-no word
  and a leading plus` reads `<@1>` as a user id, `yes` as `true` and `+7` as `7`, so the smoke cases gate every codec
  family's rejection and the forms only `parse` reads.
- **The gating set also refuses every row's unheld values and one factory argument of each family** (plan §8.3,
  `TextCodecsGatingTest`). Beyond the plan's refusal case, `every supplied codec refuses the values it cannot hold`
  runs `CodecCase.assertRefusesUnheld` over `CodecCase.ALL`, so the duration, enumeration and list codecs refuse their
  unheld values at `encode` and at `format` as the int and text codecs do; and the plan's factory case also refuses a
  reversed `long` range, a duration range whose lower bound is zero, empty enumeration entries, a blank wire name and a
  reversed list size, so each factory family refuses one argument it cannot use.
- **`TextCodecsEnumerationTest` also pins that an exception from `wireName` escapes the factory** (plan §8.1,
  `TextCodecsEnumerationTest`). `an exception the wire name throws escapes the factory as it is` throws from the wire
  name for the first entry and for the last, and an `IllegalArgumentException` of its own, and each time the factory
  throws that same instance, as the `enumeration` KDoc and the plan's error-handling table (§5.6) state.
- **`TextCodecsIdsTest` also fails a mention with an empty or blank body** (plan §8.1, `TextCodecsIdsTest`). `a
  mention with an empty or blank body fails` reads `<@>`, `<@!>`, `<#>` and `<@&>`, and each with a space for the body,
  through `parse` and `decode` of every id codec, and each is a failure of the kind's phrase.
- **`TextParserLinkageTest` also passes a codec and an enum of its own module into the supplied factories** (plan
  §6.5, `TextParserLinkageTest`). `a codec of this module is an item of a supplied list` builds `TextCodecs.list` over
  the module's `PercentCodec`, and `an enum of this module is held by both supplied enumerations` builds both
  `TextCodecs.enumeration` factories, and a list of one, over a private enum `Tint` declared in the file; each reads,
  writes and fails through the interfaces compiled in the core module.
- **`CodecSupportDeterministicTest` also has a literal row for `failure` and for `refusal`** (plan §8.2,
  `CodecSupportDeterministicTest`). `CodecSupport.failure("a whole number")` is a `ValueFormatException` whose
  `expected` is `a whole number` and whose message is `The text is not valid: expected a whole number`, and
  `CodecSupport.refusal("a whole number")` is `The value cannot be held by this codec: expected a whole number`.
- **The list codec's KDoc bounds the number of items read, not the cost of a text** (plan §5.2, a list reads left to
  right in one pass, and §9, performance). Where the plan says a text of a million items costs a bounded amount and an
  oversized list text a bounded prefix, the `ListCodec` KDoc says the scan stops at the first item beyond the largest
  size, so the number of items read is bounded however many the text holds, and that the cost of one item grows with
  its length: a single long item, or a long text with no comma, is read in full before it is refused. The
  `TextCodecsNonFunctionalTest` KDoc says the same of the cost case, whose list input is many short items. The scan is
  the plan's.
