---
"@devopness/sdk-js": patch
---

`providerCode` and `providerType` on `listEnvironmentCredentials` and `listOrganizationCredentials` now take the `CloudProviderCode` and `ProviderType` enums instead of arbitrary strings, so unsupported filters are caught while writing TypeScript instead of when the request fails. Replace plain strings with the matching enum values.

```ts
import { DevopnessApiClient, SdkModels } from "@devopness/sdk-js";

const devopness = new DevopnessApiClient();

const credentials = await devopness.credentials.listEnvironmentCredentials(
  environmentId,
  undefined,
  undefined,
  SdkModels.CloudProviderCode.Aws,
  SdkModels.ProviderType.CloudProvider,
);
```
