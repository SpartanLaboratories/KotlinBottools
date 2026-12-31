# CHANGELOG.md (stage 3)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [6.8 README, CHANGELOG and CONTRIBUTING](../../../plan.md#68-readme-changelog-and-contributing)
<!-- /bluf:back -->

## What

One entry under `[Unreleased]`, Added: Discord's rules, and the data that registers a tree.

## Why

A definition that was taken before can be refused now. A user of the library reads here what is refused.

## Where

<!-- bluf:files -->
- **Location:** `CHANGELOG.md`
<!-- /bluf:files -->
- **Integration:** the last entry of the list, after the one on commands written as classes.
- **Impact:** documentation only. No version moves.

## How

<!-- bluf:links -->
- Diff: [`d32c0a9`](https://github.com/SpartanLaboratories/KotlinBottools/commit/d32c0a9e497299f98f1dd2da63418d04f6fea24b#diff-06572a96a58dc510037d5efa622f9bec8519bc1beab13c9f251e97e657a9d4ed), docs: add Discord's rules to the README and the changelog
<!-- /bluf:links -->

- It names each limit in the words of the messages, and says that whitespace around descriptions and names of choices is left out.
- It says that nothing sends the data to Discord yet, so nobody looks for a call that is not there.
