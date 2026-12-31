# bottools-core.api (stage 2)

<!-- bluf:back -->
[All BLUF files](../../README.md) · Plan: [6.6 `bottools-core/api/bottools-core.api`](../../../plan.md#66-bottools-coreapibottools-coreapi)
<!-- /bluf:back -->

## What

The ABI dump, the generated list of the public declarations. It gains `Denial` and its four kinds in 24 lines.

## Why

`apiCheck` compares the compiled classes with it. Reading it shows that nothing internal became public.

## Where

<!-- bluf:files -->
- **Location:** `bottools-core/api/bottools-core.api`
<!-- /bluf:files -->
- **Integration:** regenerated with `./gradlew :bottools-core:apiDump`.
- **Impact:** lines are only added: 1129 to 1153.

## How

<!-- bluf:links -->
- Diff of stage 2: [`550e227`](https://github.com/SpartanLaboratories/KotlinBottools/commit/550e227dde3583c9b50ca8cc06ea55eeaa9b273c#diff-1385dcb37da1cc645a4f74aa91e7057608ead5525ca3b5e2cdcfd41a5c5fd7af), feat(core): say in a refusal what was missing
<!-- /bluf:links -->

- The four kinds are `final` in it, and `Denial` itself is not.
- `AccessGrants` and `AccessRequest` are Experimental, so they are not in it.
