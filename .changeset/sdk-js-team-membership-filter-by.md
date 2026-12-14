---
"@devopness/sdk-js": patch
---

`filterBy` on `listTeamMemberships` now takes the `TeamMembershipFilterBy` enum instead of any string, so invalid link types are caught while writing TypeScript instead of when the request fails. Replace plain strings such as `"project"` with the matching enum value.

```ts
import { DevopnessApiClient, SdkModels } from "@devopness/sdk-js";

const devopness = new DevopnessApiClient();

const memberships = await devopness.teams.listTeamMemberships(
  teamId,
  undefined,
  undefined,
  SdkModels.TeamMembershipFilterBy.Project,
);
```
