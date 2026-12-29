---
"@devopness/sdk-js": patch
---

Queue a non-interactive shell command on a server with `devopness.servers.runCommandServer(serverId, serverRunCommand)`, so callers can run one-off commands through a tracked Action instead of connecting over SSH. `command` (1–10,000 characters) and `run_as_user` are required; V1 accepts `run_as_user: "devopness"` only, and `trigger_comment` is optional (up to 255 characters). The `204` response has no body, and `actionId` on `ApiResponse` carries the dispatched Action ID. `SdkModels.ActionType.RunCommand` (`"run_command"`) is also available when checking Action types.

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

No action needed for existing callers; requests that omit `run_as_user` or send a value other than `"devopness"` return `422`.
