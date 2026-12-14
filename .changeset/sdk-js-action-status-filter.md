---
"@devopness/sdk-js": patch
---

The `status` filter on `ListActionsFilterParameter`, `ListEnvironmentActionsFilterParameter`, and `ListEnvironmentActionsByResourceTypeFilterParameter` now takes the `ActionStatus` enum instead of any string, so unknown statuses are caught while writing TypeScript instead of when the request fails. Replace plain strings such as `"queued"` with the matching enum value.

```ts
import { DevopnessApiClient, SdkModels } from "@devopness/sdk-js";

const devopness = new DevopnessApiClient();

const actions = await devopness.actions.listActions(undefined, undefined, {
  status: SdkModels.ActionStatus.Queued,
});
```
