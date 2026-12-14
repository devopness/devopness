---
"@devopness/sdk-python": patch
---

The `status` filter on `ListActionsFilterParameter`, `ListEnvironmentActionsFilterParameter`, and `ListEnvironmentActionsByResourceTypeFilterParameter` now takes `ActionStatus` or one of its supported string values instead of any string, so unknown statuses are caught by type checkers before the request is sent. Replace arbitrary strings with `ActionStatus.QUEUED` or a supported literal such as `"queued"`.

```py
from devopness.models import ActionStatus, ListActionsFilterParameter

actions = devopness.actions.list_actions(
    filter=ListActionsFilterParameter(status=ActionStatus.QUEUED),
)
```
