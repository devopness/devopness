---
"@devopness/sdk-js": patch
---

`new DevopnessApiClient(...)` now accepts an optional `timeout` in milliseconds, so apps on slow connections can wait longer and apps that need to fail fast can wait less. The default stays at 30000 (30 seconds), and a request that exceeds the timeout still rejects with `NetworkError`.

```ts
import { DevopnessApiClient } from "@devopness/sdk-js";

const devopness = new DevopnessApiClient({
  apiToken: process.env.DEVOPNESS_API_TOKEN,
  timeout: 60000,
});
```
