---
"@devopness/sdk-python": patch
---

`resource_type` on `list_search_resources` (sync and async) now takes `SearchResourceType` or one of its supported string values instead of any string, so invalid search filters are caught by type checkers before the request is sent. Replace arbitrary strings with `SearchResourceType.PROJECT` or a supported literal such as `"project"`.

```py
from devopness.models import SearchResourceType

results = devopness.search.list_search_resources(
    organization_id,
    "database",
    SearchResourceType.PROJECT,
)
```
