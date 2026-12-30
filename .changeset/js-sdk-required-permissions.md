---
"@devopness/sdk-js": patch
---

Show the effective RBAC permissions required by each API operation in `@requiredPermissions` JSDoc on generated service methods. Developers can see the requirements in their editor before calling an endpoint, including dynamic placeholders and endpoints with no RBAC requirement.

```ts
import { DevopnessApiClient } from "@devopness/sdk-js";

const devopness = new DevopnessApiClient();
// Hover `devopness.applications.deleteApplication` to see:
// @requiredPermissions
// - application:delete
// - application:read
// - application:update
```
