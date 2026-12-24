# The keyed stores: as built

## Deviations

The main code, the build and the documents are as [the plan](plan.md) states them. The tests hold more than
[plan §8](plan.md#8-the-tests) lists.

### The gating set has seventeen more cases

- **Departs from:** [plan §8.5](plan.md#85-gating-set), which gives `InMemoryStorageGatingTest` four cases.
- **As built:** seventeen more smoke cases:
  - `account links are listed by user and by game` calls `linksOf` and `linksFor`;
  - `a guild's settings and entries are listed` calls `settingsOf` and `entriesOfGuild`;
  - `a text and a page limit outside their rules are refused` gives a store a value that holds U+0000, a key an empty text and
    a scan a limit of 0;
  - `a dataset name is made for a plugin and read from text` calls `DataSetName.ofPlugin` and `parse`;
  - `a busy store's failure says how long the call waited` reads a `StorageException.Busy`;
  - `the other failure kinds carry what they say` reads the properties of `Conflict`, `SchemaTooNew` and `Corrupt`, and the cause
    of `Unexpected`;
  - `a blank reason, a blank detail and a negative count of failures are refused` builds a `Conflict`, a `Corrupt` and a
    `JobState` with them;
  - `a job's state holds the time of its start and no other` compares a whole `JobState`, with `RecordedTime.At` and `NotYet`;
  - `a plugin's entries of every kind of owner come in order on the largest page` stores one entry for each case of `KvOwner` and
    reads them with `MAX_PAGE_LIMIT`;
  - `a dataset name sorts and prints as its text` uses the three constants;
  - `the stored values are equal by what they hold and print no stored text` covers the five value types that carry a text;
  - `stored values that hold something else are not equal` compares two of each of those types that differ in their text, and
    `RecordedTime.NotYet` with an `At`;
  - `owners built apart are equal when they are the same owner and only then` covers the four cases of `KvOwner`;
  - `a failure and a success each change the whole of a job's state as they should` compares the whole `JobState` after a
    failure, a success and another failure;
  - `a plugin's scan goes on after its position, up to its limit` and
    `a guild's scan goes on after its position, up to its limit and the guild's last entry` read further pages, beside entries of
    another guild and another plugin;
  - `a miss names the data it was looked for in` reads the `dataSet` of a `NotFound` from each store.
- **Reasoning:** with the plan's cases alone, a break in any of these would pass the gating set. With them, every operation of the
  four stores has a gating case that asserts what it returns or stores, and every failure kind has one. The set does
  not cover every refusal, nor the exact printed form of the value types ([`consequences.md` §5](consequences.md#5-known-gaps)).

### Three contracts have more cases

- **Departs from:** [plan §8.2](plan.md#82-the-contract-suite), 59 cases.
- **As built:** 65 cases, which run twice. Three of the new ones remove something from a store that holds nothing, and expect
  `Result.success(false)`:
  - `AccountLinkStoreContract`: `unlink for a user who never linked an account removes nothing`;
  - `GuildSettingStoreContract`: `clear for a guild that never had a setting removes nothing`;
  - `PluginKvStoreContract`: `remove for a plugin that never had an entry removes nothing`.

  Three more, in `PluginKvStoreContract`, hold a guild's scan to what the plan's cases hold a plugin's scan to:
  - `a guild's scan goes on after an entry that is gone`;
  - `an entry written during a guild's scan is met when it comes after the position`;
  - `a guild's page returned before a write does not change with it`.
- **Reasoning:** the plan's cases remove from a user, guild or plugin that was written before, and `InMemoryStorage` has another
  path for one that never was. A store can read a guild's page by another query than a plugin's, so a break in one of them does
  not show in the other.

### The values' component test has one more case

- **Departs from:** [plan §8.3](plan.md#83-component-set), `StoredValuesTest`.
- **As built:** `a value prints its type and every property but a stored text` compares the whole `toString` of `AccountLink`,
  `GuildSetting`, `JobState`, `KvKey`, `KvEntry`, `KvOwner.Guild`, `KvOwner.User`, `KvOwner.Member` and `RecordedTime.At`.
- **Reasoning:** the plan tests that no stored text is printed, which a `toString` that prints nothing would pass.

### The deterministic set has five more cases, in two new classes and one that the plan lists

- **Departs from:** [plan §8.4](plan.md#84-deterministic-set).
- **As built:**
  - `PageLimitDeterministicTest`, new, one case: `requirePageLimit` accepts 1 and 1000, and refuses 0 and 1001 with its message;
  - `RecordedTimeDeterministicTest`, new, two cases: `RecordedTime.At` drops the part of a time below a millisecond, and keeps a
    time beyond a `Long` of milliseconds at its bound;
  - `StorageNamesDeterministicTest`, two more cases: the texts `DataSetName.parse` reads and refuses, 67 and 68 characters
    among them, and the order `compareTo` gives.
- **Reasoning:** each is a pure function of its input, and the set pins such functions at their edges.
