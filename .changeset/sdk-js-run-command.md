---
"@devopness/sdk-js": patch
---

Run a non-interactive shell command on a server with `devopness.servers.runCommandServer(serverId, serverRunCommand)`. Pass `command` (required string), `run_as_user` (`"devopness"`), and optionally `trigger_comment`. The `204` response has no body; `actionId` on `ApiResponse` gives the new Action ID. `SdkModels.ActionType.RunCommand` (`"run_command"`) is available for Action type checks.

```ts
import { DevopnessApiClient, SdkModels } from "@devopness/sdk-js";

const devopness = new DevopnessApiClient();

const response = await devopness.servers.runCommandServer(serverId, {
  command: "df -h",
  run_as_user: "devopness",
  trigger_comment: "Checking disk space before the release.",
});

console.log(response.actionId);
```
