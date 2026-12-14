---
"@devopness/sdk-js": patch
---

Generated enums now accept both their members and the exact string values, matching the Python SDK. A type such as `SdkModels.ActionStatus` accepts `SdkModels.ActionStatus.InProgress` and `"in-progress"`, while arbitrary strings are still rejected at compile time.

```ts
import { DevopnessApiClient, SdkModels } from "@devopness/sdk-js";

const devopness = new DevopnessApiClient();

await devopness.actions.listActions(undefined, undefined, {
  status: "in-progress",
});
```

Migration: code that used an enum member as a type, such as `SdkModels.ActionStatus.Failed`, must use `typeof SdkModels.ActionStatus.Failed` or the enum type `SdkModels.ActionStatus`.
