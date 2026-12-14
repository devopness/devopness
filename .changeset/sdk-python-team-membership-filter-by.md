---
"@devopness/sdk-python": patch
---

`filter_by` on `list_team_memberships` (sync and async) now takes `TeamMembershipFilterBy` or one of its supported string values instead of any string, so invalid link types are caught by type checkers before the request is sent. Replace arbitrary strings with `TeamMembershipFilterBy.PROJECT` or a supported literal such as `"project"`.

```py
from devopness.models import TeamMembershipFilterBy

memberships = devopness.teams.list_team_memberships(
    team_id,
    filter_by=TeamMembershipFilterBy.PROJECT,
)
```
