# Changesets

Each `.md` file here becomes a CHANGELOG entry and a version bump. The CLI reads every markdown file in this folder except this README, so keep templates and notes elsewhere.

## Conventions

- Package IDs: `@devopness/sdk-js`, `@devopness/sdk-python` (published on PyPI as `devopness`), `@devopness/ui-react`. The JS and Python SDK versions move independently.
- One file per logical change. Lead with what users can do, say who notices, add one minimal example, and give the exact migration action when behavior changes. Breaking changes go first, as old behavior → new behavior.
- Each body is copied verbatim into every listed package's CHANGELOG. If a change needs different examples per SDK, write one file per package with only that package's example.
- Skip changesets for CI, tests, generators, lockfiles, and refactors with no observable effect. API spec PRs need one when the published contract changes; the bot asks for it.

## Bump

`patch` is for daily work, including breaking changes inside an existing package (SemVer patch + minor). `minor` is for a significant product-level change such as launching or removing a service (our SemVer-major equivalent). `major` is only for a rare, announced release. See [CONTRIBUTING.md](../CONTRIBUTING.md#choosing-the-bump).

## Examples

Use these as templates and replace the names and values with the real ones from the change.

Patch with a new field, JS SDK only:

````md
---
"@devopness/sdk-js": patch
---

Add optional `target_url` to `HookPipelineCreate` so callers can set the URL that an outgoing hook requests.

```ts
import { DevopnessApiClient, SdkModels } from "@devopness/sdk-js";

const devopness = new DevopnessApiClient();

await devopness.pipelines.hooks.addPipelineHook(SdkModels.HookTypeParam.Outgoing, pipelineId, {
  name: "my-hook",
  target_url: "https://example.test/webhook",
});
```
````

Breaking patch with a migration action, Python SDK only:

````md
---
"@devopness/sdk-python": patch
---

`secret_algorithm` now takes `HookSecretAlgorithm` instead of any string. Replace plain strings with `HookSecretAlgorithm.SHA256`.

```py
from devopness.models import HookSecretAlgorithm, HookUpdate

devopness.hooks.update_hook(
    hook_id,
    "incoming",
    HookUpdate(id=hook_id, name="my-hook", secret_algorithm=HookSecretAlgorithm.SHA256),
)
```
````

Before opening a PR, run `npx changeset status --since=origin/main`. There is no CI check for changesets yet, so make it part of your review checklist.
