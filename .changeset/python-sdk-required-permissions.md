---
"@devopness/sdk-python": patch
---

Show the effective RBAC permissions required by each API operation in the generated service method docstrings. Developers can check the requirements in their editor or with `help()` before calling an endpoint, including dynamic placeholders and authenticated endpoints with no RBAC requirement.

```py
from devopness.services.application_service import ApplicationService

help(ApplicationService.delete_application)
## Required Permissions:
#     - `application:delete`
#     - `application:read`
#     - `application:update`
```
