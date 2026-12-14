---
"@devopness/sdk-js": patch
---

`resourceType` on `listSearchResources` now takes the `SearchResourceType` enum instead of any string, so unsupported search filters are caught while writing TypeScript instead of when the request fails. Replace plain strings such as `"project"` with `SdkModels.SearchResourceType.Project`.

```ts
import { DevopnessApiClient, SdkModels } from "@devopness/sdk-js";

const devopness = new DevopnessApiClient();

const results = await devopness.search.listSearchResources(
  organizationId,
  "database",
  SdkModels.SearchResourceType.Project,
);
```
