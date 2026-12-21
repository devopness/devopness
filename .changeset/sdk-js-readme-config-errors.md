---
"@devopness/sdk-js": patch
---

The README now documents the options accepted by `new DevopnessApiClient(...)` (`apiToken`, `baseURL` and their defaults) and how to handle failed calls with `SdkExceptions.ApiError` and `SdkExceptions.NetworkError`.

```js
import { DevopnessApiClient, SdkExceptions } from "@devopness/sdk-js";

try {
  await new DevopnessApiClient({ apiToken: process.env.DEVOPNESS_API_TOKEN }).users.getUserMe();
} catch (error) {
  if (error instanceof SdkExceptions.ApiError) console.error(error.status, error.message, error.errors);
}
```
