---
"@devopness/sdk-js": patch
"@devopness/sdk-python": patch
---

Change `secret_algorithm` in the `HookPipelineCreate` and `HookUpdate` models from a free-form string to the `HookSecretAlgorithm` enum, which currently contains only `sha256`. This makes unsupported algorithms visible at compile time for SDK users instead of at request time.

TypeScript (create):

```ts
import { DevopnessApiClient, SdkModels } from '@devopness/sdk-js';

const devopness = new DevopnessApiClient();

await devopness.hooks.addPipelineHook(SdkModels.HookTypeParam.Incoming, pipelineId, {
  name: 'my-hook',
  secret_algorithm: SdkModels.HookSecretAlgorithm.Sha256, // 'sha256'
});
```

Python (update):

```py
from devopness import DevopnessClient
from devopness.models import HookSecretAlgorithm, HookTypeParam, HookUpdate

devopness = DevopnessClient()

devopness.hooks.update_hook(
    hook_id,
    HookTypeParam.INCOMING,
    HookUpdate(name="my-hook", secret_algorithm=HookSecretAlgorithm.SHA256),
)
```
