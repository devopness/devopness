---
"@devopness/sdk-python": patch
---

Queue a non-interactive shell command on a server with `devopness.servers.run_command_server(server_id, server_run_command)` (sync and async), so callers can run one-off commands through a tracked Action instead of connecting over SSH. `ServerRunCommand` requires `command` (1–10,000 characters) and `run_as_user`; V1 accepts `run_as_user="devopness"` only, and `trigger_comment` is optional (up to 255 characters). The `204` response has no body, and `action_id` on `DevopnessResponse` carries the dispatched Action ID. `ActionType.RUN_COMMAND` (`"run_command"`) is also available when checking Action types.

```py
from devopness import DevopnessClient
from devopness.models import ServerRunCommand

devopness = DevopnessClient()

response = devopness.servers.run_command_server(
    server_id,
    ServerRunCommand(
        command="df -h",
        run_as_user="devopness",
        trigger_comment="Checking disk space before the release.",
    ),
)

print(response.action_id)
```

No action needed for existing callers; requests that omit `run_as_user` or send a value other than `"devopness"` return `422`.
