---
"@devopness/sdk-python": patch
---

Run a non-interactive shell command on a server with `devopness.servers.run_command_server(server_id, server_run_command)` (sync and async). Pass `command` (required string), `run_as_user` (`"devopness"`), and optionally `trigger_comment`. The `204` response has no body; `action_id` on `DevopnessResponse` gives the new Action ID. `ActionType.RUN_COMMAND` (`"run_command"`) is available for Action type checks.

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
