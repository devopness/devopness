# @devopness/sdk-js

## 3.6.17

### Patch Changes

- [#4194](https://github.com/devopness/devopness/pull/4194) [`dd312db`](https://github.com/devopness/devopness/commit/dd312dbd75b4d82afb99e1983b87fd62c081d3ca) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Show the effective RBAC permissions required by each API operation in `@requiredPermissions` JSDoc on generated service methods. Developers can see the requirements in their editor before calling an endpoint, including dynamic placeholders and endpoints with no RBAC requirement.

  ```ts
  import { DevopnessApiClient } from "@devopness/sdk-js";

  const devopness = new DevopnessApiClient();
  // Hover `devopness.applications.deleteApplication` to see:
  // @requiredPermissions
  // - application:delete
  // - application:read
  // - application:update
  ```

## 3.6.16

### Patch Changes

- [#4170](https://github.com/devopness/devopness/pull/4170) [`050c3b9`](https://github.com/devopness/devopness/commit/050c3b99f10184dc6b30e63b90df7a16e8697c8e) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Run a non-interactive shell command on a server with `devopness.servers.runCommandServer(serverId, serverRunCommand)`. Pass `command` (required string), `run_as_user` (`"devopness"`), and optionally `trigger_comment`. The `204` response has no body; `actionId` on `ApiResponse` gives the new Action ID. `SdkModels.ActionType.RunCommand` (`"run_command"`) is available for Action type checks.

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

## 3.6.15

### Patch Changes

- [#4109](https://github.com/devopness/devopness/pull/4109) [`c42957e`](https://github.com/devopness/devopness/commit/c42957e733aec4afcbaabcbeee1769dcaec0366c) Thanks [@shahmirerror](https://github.com/shahmirerror)! - Validation errors in `ErrorResponseData.errors` and `ApiError.errors` now use `Record<string, string[]>` instead of `Array<Record<string, string>>`, matching the API's field-to-messages map. SDK consumers should replace array traversal with field access, for example `error.errors?.email` returns `["Taken"]` for an email validation error. Update any error fixtures and type annotations to use objects whose values are message arrays.

## 3.6.14

### Patch Changes

- [#4017](https://github.com/devopness/devopness/pull/4017) [`27b94c7`](https://github.com/devopness/devopness/commit/27b94c70c6cfcd94d7cd0e7a4a69a033e289533f) Thanks [@Asif12as](https://github.com/Asif12as)! - `pageCount` is deprecated in favor of `pagination.pageCount`. Its value and behavior are unchanged, so no code changes are required.

  List responses now tell you which page you just read, how many pages exist, and whether more items follow. Callers building list UIs or agents can keep advancing while `pagination.hasMoreItems` is true instead of parsing the `Link` header themselves. `perPage` is the requested `per_page` and is `null` when the request did not set one; a response without a `Link` header reports page 1 of 1 with `hasMoreItems: false`.

  ```ts
  const response = await devopness.applications.listEnvironmentApplications(2, 1, 15);

  response.pagination; // { currentPage: 1, perPage: 15, pageCount: 5, hasMoreItems: true }
  ```

## 3.6.13

### Patch Changes

- [#4072](https://github.com/devopness/devopness/pull/4072) [`0850d98`](https://github.com/devopness/devopness/commit/0850d980ad453690ef532134b95d8d4b515b1016) Thanks [@devopness-automations](https://github.com/devopness-automations)! - The `status` filter on `ListActionsFilterParameter`, `ListEnvironmentActionsFilterParameter`, and `ListEnvironmentActionsByResourceTypeFilterParameter` now takes the `ActionStatus` enum instead of any string, so unknown statuses are caught while writing TypeScript instead of when the request fails. Replace plain strings such as `"queued"` with the matching enum value.

  ```ts
  import { DevopnessApiClient, SdkModels } from "@devopness/sdk-js";

  const devopness = new DevopnessApiClient();

  const actions = await devopness.actions.listActions(undefined, undefined, {
    status: SdkModels.ActionStatus.Queued,
  });
  ```

- [#4072](https://github.com/devopness/devopness/pull/4072) [`0850d98`](https://github.com/devopness/devopness/commit/0850d980ad453690ef532134b95d8d4b515b1016) Thanks [@devopness-automations](https://github.com/devopness-automations)! - `providerCode` and `providerType` on `listEnvironmentCredentials` and `listOrganizationCredentials` now take the `ProviderCode` and `ProviderType` enums instead of arbitrary strings, so unsupported filters are caught while writing TypeScript instead of when the request fails. Replace plain strings with the matching enum values.

  ```ts
  import { DevopnessApiClient, SdkModels } from "@devopness/sdk-js";

  const devopness = new DevopnessApiClient();

  const credentials = await devopness.credentials.listEnvironmentCredentials(
    environmentId,
    undefined,
    undefined,
    SdkModels.ProviderCode.Aws,
    SdkModels.ProviderType.CloudProvider,
  );
  ```

- [#4076](https://github.com/devopness/devopness/pull/4076) [`3ba3adf`](https://github.com/devopness/devopness/commit/3ba3adf6370670deafb817581d2e411fed4432ac) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Generated enums now accept both their members and the exact string values, matching the Python SDK. A type such as `SdkModels.ActionStatus` accepts `SdkModels.ActionStatus.InProgress` and `"in-progress"`, while arbitrary strings are still rejected at compile time.

  ```ts
  import { DevopnessApiClient, SdkModels } from "@devopness/sdk-js";

  const devopness = new DevopnessApiClient();

  await devopness.actions.listActions(undefined, undefined, {
    status: "in-progress",
  });
  ```

  Migration: code that used an enum member as a type, such as `SdkModels.ActionStatus.Failed`, must use `typeof SdkModels.ActionStatus.Failed` or the enum type `SdkModels.ActionStatus`.

- [#4072](https://github.com/devopness/devopness/pull/4072) [`0850d98`](https://github.com/devopness/devopness/commit/0850d980ad453690ef532134b95d8d4b515b1016) Thanks [@devopness-automations](https://github.com/devopness-automations)! - `filterBy` on `listTeamMemberships` now takes the `TeamMembershipFilterBy` enum instead of any string, so invalid link types are caught while writing TypeScript instead of when the request fails. Replace plain strings such as `"project"` with the matching enum value.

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

## 3.6.12

### Patch Changes

- [#4069](https://github.com/devopness/devopness/pull/4069) [`ccb70a0`](https://github.com/devopness/devopness/commit/ccb70a00a764665514c84b14e6b090e565771ff5) Thanks [@devopness-automations](https://github.com/devopness-automations)! - `resourceType` on `listSearchResources` now takes the `SearchResourceType` enum instead of any string, so unsupported search filters are caught while writing TypeScript instead of when the request fails. Replace plain strings such as `"project"` with `SdkModels.SearchResourceType.Project`.

  ```ts
  import { DevopnessApiClient, SdkModels } from "@devopness/sdk-js";

  const devopness = new DevopnessApiClient();

  const results = await devopness.search.listSearchResources(
    organizationId,
    "database",
    SdkModels.SearchResourceType.Project,
  );
  ```

## 3.6.11

### Patch Changes

- [#3996](https://github.com/devopness/devopness/pull/3996) [`92f2e15`](https://github.com/devopness/devopness/commit/92f2e1545799b195fe04a20032aae6497c35594a) Thanks [@devopness-automations](https://github.com/devopness-automations)! - Change `secret_algorithm` in the `HookPipelineCreate` and `HookUpdate` models from a free-form string to the `HookSecretAlgorithm` enum, which currently contains only `sha256`. This makes unsupported algorithms visible at compile time for SDK users instead of at request time.

  TypeScript (create):

  ```ts
  import { DevopnessApiClient, SdkModels } from "@devopness/sdk-js";

  const devopness = new DevopnessApiClient();

  await devopness.hooks.addPipelineHook(SdkModels.HookTypeParam.Incoming, pipelineId, {
    name: "my-hook",
    secret_algorithm: SdkModels.HookSecretAlgorithm.Sha256, // 'sha256'
  });
  ```

  Python (update):

  ```py
  from devopness import DevopnessClient
  from devopness.models import HookSecretAlgorithm, HookTypeParam, HookUpdate

  devopness = DevopnessClient()

  devopness.hooks.update_hook(
      hook_id,
      HookTypeParam.INCOMING,
      HookUpdate(name="my-hook", secret_algorithm=HookSecretAlgorithm.SHA256),
  )
  ```

- [#3996](https://github.com/devopness/devopness/pull/3996) [`92f2e15`](https://github.com/devopness/devopness/commit/92f2e1545799b195fe04a20032aae6497c35594a) Thanks [@devopness-automations](https://github.com/devopness-automations)! - Add the optional `target_url` field to the `HookPipelineCreate` and `HookUpdate` models, so API clients can set the URL that outgoing hooks request when they fire.

## 3.6.10

### Patch Changes

- [#3971](https://github.com/devopness/devopness/pull/3971) [`91db074`](https://github.com/devopness/devopness/commit/91db074af6b55857b3b6276eb2f8ceef145ef9ae) Thanks [@pratik340](https://github.com/pratik340)! - Reject expired-token 401 responses with `ApiError` instead of resolving the request promise with the failed response. The `onTokenExpired` callback still fires first, so token-refresh hooks keep working.

## 3.6.9

### Patch Changes

- [#3907](https://github.com/devopness/devopness/pull/3907) [`723be87`](https://github.com/devopness/devopness/commit/723be8770091db75253d4c52a46d494273eec61b) Thanks [@pratik340](https://github.com/pratik340)! - Isolate authentication state per DevopnessApiClient so one client's tokens cannot serve another client's requests while preserving legacy static API compatibility.

## 3.6.8

### Patch Changes

- [#3910](https://github.com/devopness/devopness/pull/3910) [`e55e38d`](https://github.com/devopness/devopness/commit/e55e38d1b4dbf953bf53437698db2f2e8f26d457) Thanks [@pratik340](https://github.com/pratik340)! - Fix query string serialization to preserve explicitly supplied `false` boolean values (e.g. `include_virtual_variables=false`), which were previously omitted from API requests.

- [#3908](https://github.com/devopness/devopness/pull/3908) [`efacaf3`](https://github.com/devopness/devopness/commit/efacaf3a4746176bee9b397b14f00ef6d3fa44e6) Thanks [@devopness-automations](https://github.com/devopness-automations)! - Added support for webhook trigger condition operators.

  Incoming webhook trigger conditions can now express comparison modes beyond exact equality,
  including `equals`, `contains`, and `not_contains`.

  This unlocks richer webhook filtering for array-like payloads and makes it possible to keep
  more of the trigger logic in the webhook layer instead of deferring it to application code.

  With this update, webhook conditions can now cover cases such as:
  - matching a field exactly,
  - checking whether an array field contains a value,
  - rejecting events when a value is already present

## 3.6.7

### Patch Changes

- [#3898](https://github.com/devopness/devopness/pull/3898) [`8762052`](https://github.com/devopness/devopness/commit/876205203336a445a18711b9c13c8b3cad73c9ff) Thanks [@devopness-automations](https://github.com/devopness-automations)! - ### Create hooks with a custom secret

  - Incoming hook creation can now accept `secret` instead of always letting Devopness generate one.
  - Example: create a hook with `secret: "my-signing-secret"` when you already manage the secret outside Devopness.

  ### Control signature prefix handling
  - Incoming hooks can now define whether the signature header includes the algorithm prefix through `secret_signature_has_algorithm_prefix`.
  - Example: set it to `true` when the provider sends signatures like `sha256=<hex>`, or `false` when the header contains only the raw hex value.

  ### Update hook secrets without recreating the hook
  - Existing incoming hooks can now replace their signing secret through `secret`.
  - Existing incoming hooks can also update `secret_signature_has_algorithm_prefix` without creating a new hook.

## 3.6.6

### Patch Changes

- [#3844](https://github.com/devopness/devopness/pull/3844) [`f7bdd3f`](https://github.com/devopness/devopness/commit/f7bdd3f4b9f28582fb1dc2d0f6f5c0c40b0e207f) Thanks [@devopness-automations](https://github.com/devopness-automations)! - Fixed incoming hook triggers so you can send the payload that should reach the hook.

  ```ts
  import { DevopnessApiClient } from "@devopness/sdk-js";

  const devopness = new DevopnessApiClient();

  await devopness.hooks.triggerHook(hookId, {
    event_id: 123,
    title: "Fix login flow",
  });
  ```

## 3.6.5

### Patch Changes

- [#3644](https://github.com/devopness/devopness/pull/3644) [`ff70f0a`](https://github.com/devopness/devopness/commit/ff70f0aa2b6634d26bb38d1346aa5152633c45fc) Thanks [@devopness-automations](https://github.com/devopness-automations)! - Added Search, which lets you find resources you can access by name inside a specific organization.

  Configure your API token and organization slug, then try this right away:

  ```ts
  import { DevopnessApiClient } from "@devopness/sdk-js";

  const devopness = new DevopnessApiClient({
    apiToken: "your-api-token",
  });

  const results = await devopness.search.listSearchResources(
    "your-organization-slug",
    "app",
    "application",
  );
  ```

## 3.6.4

### Patch Changes

- [#3626](https://github.com/devopness/devopness/pull/3626) [`ff79526`](https://github.com/devopness/devopness/commit/ff79526de62978f36005315cb1eaafdec3f654cd) Thanks [@devopness-automations](https://github.com/devopness-automations)! - Updated the `filter` field examples in methods that support filters so they only show real example values.

## 3.6.3

### Patch Changes

- [#3614](https://github.com/devopness/devopness/pull/3614) [`f6e5578`](https://github.com/devopness/devopness/commit/f6e55783f062df388f383ac6b5cfd1ef3475f23c) Thanks [@devopness-automations](https://github.com/devopness-automations)! - Added support for filtering by `name` in the Environment Application List endpoint (`/environments/<id>/applications?filter[name]=<value>`) and SDK methods.

## 3.6.2

### Patch Changes

- [#3551](https://github.com/devopness/devopness/pull/3551) [`a36c20a`](https://github.com/devopness/devopness/commit/a36c20a8c640383df91850881f6bead670069be2) Thanks [@devopness-automations](https://github.com/devopness-automations)! - Update the description for the user activity endpoint in the API docs and SDKs.

## 3.6.1

### Patch Changes

- [#3470](https://github.com/devopness/devopness/pull/3470) [`0223644`](https://github.com/devopness/devopness/commit/0223644911db56c8cca54f66480edd6825e17fb3) Thanks [@devopness-automations](https://github.com/devopness-automations)! - Expose the new server instance spec fields, `memory` and `vcpus`, in the generated SDK models so clients can inspect the selected machine shape when provisioning servers.

## 3.6.0

### Minor Changes

- [#3451](https://github.com/devopness/devopness/pull/3451) [`dd6955b`](https://github.com/devopness/devopness/commit/dd6955b5f0575c4e3e236a2e4ba05fc440366984) Thanks [@devopness-automations](https://github.com/devopness-automations)! - Added support for `filter` query parameters in list endpoints for **Actions** and **Environment Actions**.

  ### Example Usage

  ```javascript
  const actions = await devopness.actions.listActions(
    /* page */
    1,
    /* perPage */
    20,
    {
      organization_id: 123,
      project_id: 456,
      status: "queued",
    },
  );

  const environmentActions = await devopness.environmentsActions.listEnvironmentActions(
    /* environmentId */
    environmentId,
    /* page */
    1,
    /* perPage */
    20,
    {
      resource_type: "application",
      resource_id: 321,
      status: "completed",
    },
  );
  ```

  If the filter object is omitted, the methods keep their previous behavior and return the unfiltered list.

## 3.5.6

### Patch Changes

- [#3397](https://github.com/devopness/devopness/pull/3397) [`1e995bc`](https://github.com/devopness/devopness/commit/1e995bce4389aa8558de00ccf8c263e800f551fc) Thanks [@devopness-automations](https://github.com/devopness-automations)! - Add support for applying application templates by template ID or raw template manifest, including dry-run validation.

## 3.5.5

### Patch Changes

- [#3385](https://github.com/devopness/devopness/pull/3385) [`9d21f3d`](https://github.com/devopness/devopness/commit/9d21f3d25a4a80ef3149648fd84a0900aa5adf88) Thanks [@devopness-automations](https://github.com/devopness-automations)! - Fix the "Add Application" method and add a specific method to create an application using templates (applyTemplateEnvironmentApplication).

## 3.5.4

### Patch Changes

- [#3352](https://github.com/devopness/devopness/pull/3352) [`983ace3`](https://github.com/devopness/devopness/commit/983ace3d58148c108096f2438f3222805090fdf8) Thanks [@devopness-automations](https://github.com/devopness-automations)! - Add support for Application Templates

## 3.5.3

### Patch Changes

- [#3286](https://github.com/devopness/devopness/pull/3286) [`9a611b2`](https://github.com/devopness/devopness/commit/9a611b27362e36ed90fe0987cb4d5ac4a17475c4) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Expose the Action Context - Organization, Project, Environment - in endpoints that return a list of actions like GET /actions

## 3.5.2

### Patch Changes

- [#3273](https://github.com/devopness/devopness/pull/3273) [`5800c26`](https://github.com/devopness/devopness/commit/5800c26746f35759a6cd0b6ccfc8d0d4ada8714c) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Add support for Symlink Variables

## 3.5.1

### Patch Changes

- [#3270](https://github.com/devopness/devopness/pull/3270) [`b9058ca`](https://github.com/devopness/devopness/commit/b9058ca507280b2e6afd4d68026ddbf3f9173d67) Thanks [@jfoliveira](https://github.com/jfoliveira)! - Fix `accessToken` expiry checks so SDK-JS can decode JWT payloads in browser runtimes and safely ignore malformed tokens instead of throwing from the axios error path.

## 3.5.0

### Minor Changes

- [#3242](https://github.com/devopness/devopness/pull/3242) [`42b13b2`](https://github.com/devopness/devopness/commit/42b13b24e3e2a82fd62de3b65347e3fd86d56d52) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Adds optional `trigger_comment` support to action-triggered pipeline and daemon operations, exposes `supports_trigger_comment` in pipeline settings, and adds `ubuntu_26_04` to the cloud OS version enum.

## 3.4.1

### Patch Changes

- [#3097](https://github.com/devopness/devopness/pull/3097) [`6511661`](https://github.com/devopness/devopness/commit/6511661f3649867c1f1b4ece5ac3ad4f98a376df) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Added support for Source Providers with more than one connection type. e.g. Github Application

## 3.4.0

### Minor Changes

- [#3042](https://github.com/devopness/devopness/pull/3042) [`2fadc1a`](https://github.com/devopness/devopness/commit/2fadc1a158e22f8789134a6102c6906486f0eaa3) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Credentials now live at the organization level instead of being tied to individual environments. This means you can create a credential once and reuse it across multiple environments.

  ## ⚠️ Breaking Changes

  ### The `addEnvironmentCredential()` method has been removed

  You can no longer create credentials directly within an environment. Instead, you create them at the organization level and link them to environments.

  ## New Features

  ### Organization-level credential management

  **List all credentials in your organization:**

  ```javascript
  const credentials = await devopness.credentials.listOrganizationCredentials(organizationId);
  ```

  **Create a credential at organization level:**

  ```javascript
  const credential = await devopness.credentials.addOrganizationCredential(organizationId, {
    name: "My Cloud Provider",
    provider_code: "aws", // or 'azure', 'gcp', 'digitalocean', etc.
    settings: {
      // Provider-specific configuration
    },
  });
  ```

  ### Environment credential linking

  **Link a credential to an environment:**

  ```javascript
  await devopness.credentials.linkCredentialToEnvironment(environmentId, credentialId, {});
  ```

  **Unlink a credential from an environment:**

  ```javascript
  await devopness.credentials.unlinkCredentialFromEnvironment(environmentId, credentialId);
  ```

  ## What Stays the Same?
  - **Listing environment credentials** - `listEnvironmentCredentials()` still works
  - **Getting credential details** - `getCredential()` unchanged
  - **Updating credentials** - `updateCredential()` unchanged
  - **Deleting credentials** - `deleteCredential()` unchanged
  - **Credential settings and configuration** - All the same credential types and settings are supported

## 3.3.3

### Patch Changes

- [#3018](https://github.com/devopness/devopness/pull/3018) [`80e666a`](https://github.com/devopness/devopness/commit/80e666afeb03afac75a2b745a598475e838e9c40) Thanks [@Diegiwg](https://github.com/Diegiwg)! - This update exposes the **Organization** that the action belongs to. The same applies to **Pipelines**.

## 3.3.2

### Patch Changes

- [#2955](https://github.com/devopness/devopness/pull/2955) [`224ab07`](https://github.com/devopness/devopness/commit/224ab078e72d8b3c1f31f8aa2a8d50962714ae21) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Add support for filtering linked resources by type in `GET /resource-links/{resource_type}/{resource_id}/{link_type}` endpoint.

  > When listing resources linked to a base resource (either parent or child relationships), you can now filter the results to return
  > only linked resources of a specific type using the new `linkedResourceType` query parameter.

## 3.3.1

### Patch Changes

- [#2761](https://github.com/devopness/devopness/pull/2761) [`4843293`](https://github.com/devopness/devopness/commit/4843293e0cadd659cb05a55c49ef9eceba58e874) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Fix the property type **network** in the **SubnetRelation** model

## 3.3.0

### Minor Changes

- [#2749](https://github.com/devopness/devopness/pull/2749) [`894e01d`](https://github.com/devopness/devopness/commit/894e01d7d66c2131e473caa769cca8f8f7da467a) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Migrate team and role management to organization-based architecture

  ## ⚠️ Breaking Changes

  ### Removed nested service APIs

  Team and role management methods have been moved from nested service paths to the main `teams` and `roles` services:

  **Removed:**

  - `devopness.projects.roles.*` → Use `devopness.roles.*`
  - `devopness.projects.teams.*` → Use `devopness.teams.*`
  - `devopness.environments.teams.*` → Use `devopness.teams.*`
  - `devopness.environments.teamMemberships.*` → Use `devopness.teams.*`
  - `devopness.teams.memberships.*` → Use `devopness.teams.*`

  ### Migration Examples

  **Before:**

  ```javascript
  // Linking team to environment
  await devopness.environments.teams.linkTeamToEnvironment(envId, teamId, data);

  // Listing environment team memberships
  await devopness.environments.teamMemberships.listEnvironmentTeamMemberships(envId);

  // Managing project roles
  await devopness.projects.roles.addProjectRole(projectId, roleData);
  ```

  **After:**

  ```javascript
  // All team operations now in teams service
  await devopness.teams.linkTeamToEnvironment(envId, teamId, data);

  await devopness.teams.listEnvironmentTeamMemberships(envId);

  // Roles now organization-based
  await devopness.roles.addOrganizationRole(organizationId, roleData);
  ```

  ## New Features

  ### Organization-level team management
  - `addOrganizationTeam(organizationId, data)` - Create team at organization level
  - `listOrganizationTeams(organizationId)` - List all teams in an organization
  - `listOrganizationTeamMemberships(organizationId)` - List team memberships in organization
  - `linkTeamToOrganization(organizationId, teamId, data)` - Link team to organization with role
  - `unlinkTeamFromOrganization(organizationId, teamId)` - Remove team from organization

  ### Enhanced team linking
  - `linkTeamToProject(projectId, teamId, data)` - Link team to project with role
  - `unlinkTeamFromProject(projectId, teamId)` - Remove team from project
  - `listProjectTeamMemberships(projectId)` - List team memberships in project
  - `listTeamMemberships(teamId)` - List all memberships of a specific team

  ### Organization-level role management
  - `addOrganizationRole(organizationId, data)` - Create custom role at organization level
  - `listOrganizationRoles(organizationId)` - List all roles in an organization

  ## Impact

  If you were using nested service paths for team or role management, you must update your code to use the new flat service structure. All team operations are now consolidated under `devopness.teams.*` and roles under `devopness.roles.*`.

## 3.2.1

### Patch Changes

- [#2745](https://github.com/devopness/devopness/pull/2745) [`53e6454`](https://github.com/devopness/devopness/commit/53e6454ccd72f1c52f2ed107b207cfaff150b64b) Thanks [@Diegiwg](https://github.com/Diegiwg)!

  - Added a method to list all subnets belonging to an environment:

    ```javascript
    devopness.subnets.listEnvironmentSubnets(environmentId);
    ```

## 3.2.0

### Minor Changes

- [#2717](https://github.com/devopness/devopness/pull/2717) [`633041c`](https://github.com/devopness/devopness/commit/633041cc95c0951868be9e47df79943a680fe5df) Thanks [@Diegiwg](https://github.com/Diegiwg)!

  ## ⚠️ Breaking Change

  ### Simplified deployment workflow for multiple resource types

  Previously, deploying resources required a multi-step process: listing pipelines, finding the deploy pipeline, and triggering an action. Now, dedicated `deploy()` methods provide direct deployment capabilities.

  **Affected resources:**

  - Cron Jobs
  - Daemons
  - Network Rules
  - Servers
  - Services
  - SSH Keys
  - SSL Certificates
  - Virtual Hosts

  ### What Changed

  The deploy pipeline is no longer visible or accessible through the pipelines API for these resources. Instead, use the new dedicated deployment methods.

  ### Migration Example

  **Before:**

  ```javascript
  import { DevopnessApiClient } from "@devopness/sdk-js";

  const devopness = new DevopnessApiClient();

  // Old multi-step approach
  const pipelines = await devopness.pipelines.listResourcePipelines(
    environmentId,
    resourceType,
    resourceId,
  );

  const deployPipeline = pipelines.data.find((p) => p.type === "deploy");

  await devopness.actions.triggerPipelineAction(deployPipeline.id, {
    servers: [serverId],
  });
  ```

  **After:**

  ```javascript
  import { DevopnessApiClient } from "@devopness/sdk-js";

  const devopness = new DevopnessApiClient();

  // New simplified approach
  await devopness.cronJobs.deployCronJob(cronJobId, {
    servers: [serverId],
  });

  // Other examples:
  await devopness.daemons.deployDaemon(daemonId, { servers: [serverId] });
  await devopness.services.deployService(serviceId, { servers: [serverId] });
  await devopness.sshKeys.deploySshKey(sshKeyId, { servers: [serverId] });
  ```

  ### Impact

  If you were programmatically listing or managing deploy pipelines for these resources, you must migrate to the new deployment methods.

  The deploy pipeline will no longer appear in pipeline listings for these resource types.

### Patch Changes

- [#2710](https://github.com/devopness/devopness/pull/2710) [`9717960`](https://github.com/devopness/devopness/commit/97179603f7a873000fe899b69f557a0692b60ee5) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Update documentation to guide users to use token-based authentication (Personal Access Tokens and Project API Tokens) instead of deprecated email/password method

## 3.1.10

### Patch Changes

- [#2660](https://github.com/devopness/devopness/pull/2660) [`2ac061b`](https://github.com/devopness/devopness/commit/2ac061ba08629ee8093f68eb5150241779e5aae4) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Fix `CronJobPattern` Enum to include `Custom` option.

## 3.1.9

### Patch Changes

- [#2581](https://github.com/devopness/devopness/pull/2581) [`75c81ab`](https://github.com/devopness/devopness/commit/75c81ab40beedb394c36f0bb74ac1837e5147e45) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Expose the `addOrganizationProject` method to create a project under an organization.

## 3.1.8

### Patch Changes

- [#2578](https://github.com/devopness/devopness/pull/2578) [`75ae202`](https://github.com/devopness/devopness/commit/75ae202fc3224d339c67ea673e2c9228eb4f9506) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Add methods to `delete` **environments**, **projects** and **organizations**.

## 3.1.7

### Patch Changes

- [#2544](https://github.com/devopness/devopness/pull/2544) [`5a31613`](https://github.com/devopness/devopness/commit/5a31613a8711bd5398aefda3d3cadf160c1c39e8) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Fix the `ActionTargetCredentialData::provider_code` type to include `Source Providers` (ProviderCode::Enum)

## 3.1.6

### Patch Changes

- [#2436](https://github.com/devopness/devopness/pull/2436) [`5c3fa8a`](https://github.com/devopness/devopness/commit/5c3fa8a6848b886b3d6b759e02e0ab93b8d51fbb) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Fix the `URL Slug` type in Create and Update Organizations

## 3.1.5

### Patch Changes

- [#2423](https://github.com/devopness/devopness/pull/2423) [`c25e683`](https://github.com/devopness/devopness/commit/c25e6832ee15519a46a9f9ff9be06cb5e7f5007e) Thanks [@Diegiwg](https://github.com/Diegiwg)!

  **Changes**

  The `Get User` method has been updated to accept only the `URL Slug` of a `User` or `Organization`, returning the entity’s public information: **ID, URL Slug, and Type**.

## 3.1.4

### Patch Changes

- [#2363](https://github.com/devopness/devopness/pull/2363) [`4701800`](https://github.com/devopness/devopness/commit/470180034a1a478c252448a4fa82dafda3e676a4) Thanks [@Diegiwg](https://github.com/Diegiwg)!

  ### Added

  Added support for a new parameter `owner` in the `getProjects` method.
  This parameter allows filtering projects by **owner ID** or **URL slug** (user or organization).

  If the parameter is omitted, the method retains its previous behavior — returning **all projects accessible** by the authenticated user.

  ### Removed

  Removed the `listOrganizationProjects` method, as its functionality is now covered by the `getProjects` method with the new `owner` filter.

## 3.1.3

### Patch Changes

- [#2352](https://github.com/devopness/devopness/pull/2352) [`20ad24e`](https://github.com/devopness/devopness/commit/20ad24e08e764379379b69b990dec011942db840) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Fix **OrganizationRelation.owner** and **UserRelation.url_slug** types

## 3.1.2

### Patch Changes

- [#2335](https://github.com/devopness/devopness/pull/2335) [`91b8819`](https://github.com/devopness/devopness/commit/91b8819575d07fdd300e721ab6925eaa8e0cf51d) Thanks [@Diegiwg](https://github.com/Diegiwg)!
  - Add the **public_accept_url** field in team invitations
  - Remove the **token** field from team invitations

## 3.1.1

### Patch Changes

- [#2326](https://github.com/devopness/devopness/pull/2326) [`a1d925e`](https://github.com/devopness/devopness/commit/a1d925e6c5d7749038b6fa65632cf1bd9da4d3e3) Thanks [@Diegiwg](https://github.com/Diegiwg)!
  - Removed methods for listing **activities** and **environments** of an **organization**
  - Added `owner` and `owner_type` properties when listing or fetching project details, indicating the project owner (can be a user or an organization)

## 3.1.0

### Minor Changes

- [#2311](https://github.com/devopness/devopness/pull/2311) [`ca9eed3`](https://github.com/devopness/devopness/commit/ca9eed3ae6adfbfb38506cf7119efaf5bea17d8b) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Added a method to list all memberships (links) of a given team, showing which environments the team has access to and the corresponding roles.

  ### Example Usage

  ```javascript
  import { DevopnessApiClient } from "@devopness/sdk-js";

  const devopness = new DevopnessApiClient();

  const teamId = 123;
  const response = devopness.teams.memberships.listTeamMemberships(teamId);

  for (const membership of response.data) {
    console.log(
      `Access to environment ${membership.environment.name} with role ${membership.role.name}`,
    );
  }
  ```

## 3.0.1

### Patch Changes

- [#2282](https://github.com/devopness/devopness/pull/2282) [`9932dc9`](https://github.com/devopness/devopness/commit/9932dc991ed985e2148ac2ffffdf2bcaf0aeb603) Thanks [@Diegiwg](https://github.com/Diegiwg)!

  ## Changes
  - Added a dedicated method to create projects under an organization: `devopnessClient.projects.addOrganizationProject`
  - Removed the `organization_id` parameter from `devopnessClient.projects.addProject`, as organization-specific project creation is now handled by the new method.

## 3.0.0

### Major Changes

- [#2272](https://github.com/devopness/devopness/pull/2272) [`35bf25d`](https://github.com/devopness/devopness/commit/35bf25df929890ef8fd439b99a95d4a365f73e6f) Thanks [@Diegiwg](https://github.com/Diegiwg)!

  ## Changes
  - Added support for **Public Team Invitations**, allowing teams to generate shareable links that let any user with the link join the team.

  ### ⚠️ Breaking change
  - The structure used to create team invitations has changed to include a new field defining the type of invitation (`"private"` or `"public"`).
  - The email address is now optional and only required for private invitations.
  - This change affects any process or integration that creates team invitations and requires adjustments to align with the new format.

  ### Additionally
  - The process for accepting invitations now supports authorization via a token when handling public invitations.

## 2.164.10

### Patch Changes

- [#2243](https://github.com/devopness/devopness/pull/2243) [`2f12356`](https://github.com/devopness/devopness/commit/2f12356b41ac52cc9478f6f05f5117862bfd5bfd) Thanks [@Diegiwg](https://github.com/Diegiwg)!

  ## Added
  - New method in the `static` service to **list available subscription plans** in Devopness.

  ## Deprecated
  - User management methods (`create`, `update`, `etc`) and authentication methods (`login`, `logout`, `refresh-token`, `etc`) are now **deprecated**.
    - They always return **403 Forbidden**.
    - Their signatures have been simplified to **accept no arguments**.

## 2.164.9

### Patch Changes

- [#2104](https://github.com/devopness/devopness/pull/2104) [`b898cc5`](https://github.com/devopness/devopness/commit/b898cc54fb41026f0d7ee1265399b9b5f1c6cb3e) Thanks [@Diegiwg](https://github.com/Diegiwg)! - **Fixed** typo's in Project API Token documentation.

## 2.164.8

### Patch Changes

- [#2098](https://github.com/devopness/devopness/pull/2098) [`42d50a5`](https://github.com/devopness/devopness/commit/42d50a5feb2e534a14c21deecdbdbf2044f23082) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Refactored `add` and `rotate` methods to accept `expires_at: datetime` instead of `expires_in`.

  This change allows creating tokens with custom expiration dates, limited to **up to one year in the future**.

## 2.164.7

### Patch Changes

- [#2092](https://github.com/devopness/devopness/pull/2092) [`288caf9`](https://github.com/devopness/devopness/commit/288caf90776c2aef3a7eb67ee627956deab5a99d) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Introduced support for authentication via **API Tokens** in `DevopnessApiClient` configuration.

  Now you can provide an `apiToken` when creating the client, and also get/set it dynamically at runtime, enabling flexible token management (e.g., switching between a **Personal Access Token** and a **Project API Token**).

  **Example:**

  ```javascript
  import { DevopnessApiClient, SdkModels } from "@devopness/sdk-js";

  const devopness = new DevopnessApiClient({
    apiToken: "devopness_pat_<rest_of_the_token>",
  });

  // Example: use Personal Access Token to list projects
  const project = await devopness.projects.listProjects().then((res) => res.data[0]);
  const role = await devopness.projects.roles
    .listProjectRoles(project.id)
    .then((res) => res.data[0]);

  // Create a new Project API Token
  const projectToken = await devopness.apiTokens.addProjectApiToken(project.id, {
    name: "My Project Token",
    expires_in: SdkModels.ApiTokenAllowedExpiration._7Days,
    role_id: role.id,
  });

  // Switch to the new token at runtime
  devopness.apiToken = projectToken.data.token;
  ```

## 2.164.6

### Patch Changes

- [#2059](https://github.com/devopness/devopness/pull/2059) [`51bb85e`](https://github.com/devopness/devopness/commit/51bb85e4cf370a3c0000709d9628e6854d4877d3) Thanks [@Diegiwg](https://github.com/Diegiwg)! - **New**
  - Added support for Hetzner as a Cloud Provider

## 2.164.5

### Patch Changes

- [#1966](https://github.com/devopness/devopness/pull/1966) [`edf00bf`](https://github.com/devopness/devopness/commit/edf00bfc4ad3f3a3c8f5ecefc733262dc57cc90c) Thanks [@Diegiwg](https://github.com/Diegiwg)! - **Changes**

  Fix action and action target field types

## 2.164.4

### Patch Changes

- [#1942](https://github.com/devopness/devopness/pull/1942) [`4a57b88`](https://github.com/devopness/devopness/commit/4a57b88cd497c02f8f202bc130a834257d04f789) Thanks [@Diegiwg](https://github.com/Diegiwg)! - **Changes**
  - Added support for a target query parameter to filter variables by target in the listing endpoint
  - Added a query parameter to allow exclusion of Devopness-generated virtual variables from the listing
  - Fixed the documentation for the variable.created_by_user field to indicate it is nullable, which applies to virtual variables

## 2.164.3

### Patch Changes

- [#1877](https://github.com/devopness/devopness/pull/1877) [`46fa571`](https://github.com/devopness/devopness/commit/46fa571a0434bb8a3fd648195149f918ad2bd7e4) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Corrected validation rules for the `user name` field

## 2.164.2

### Patch Changes

- [#1786](https://github.com/devopness/devopness/pull/1786) [`0c52385`](https://github.com/devopness/devopness/commit/0c52385346df92b1c6cffc9452f5944057bb96e4) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Updated SDK methods that accept `hook_type` to use the `HookTypeParam` enum instead of plain strings.
  This change clearly defines the allowed values for this field, reducing the likelihood of user errors.

## 2.164.1

### Patch Changes

- [#1751](https://github.com/devopness/devopness/pull/1751) [`830e13c`](https://github.com/devopness/devopness/commit/830e13cca7f4d4f4f93f8973551639aeb62e772c) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Make **url_slug** field optional to ensure compatibility with Prod and Dev API versions.

## 2.164.0

### Minor Changes

- [#1728](https://github.com/devopness/devopness/pull/1728) [`4b99969`](https://github.com/devopness/devopness/commit/4b999691964e897b3046d641db4a3ed86b656711) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Added the `architecture` field to the `CloudInstanceRelation` model, allowing access to the instance architecture (e.g., x86_64, arm64).

## 2.163.7

### Patch Changes

- [#1673](https://github.com/devopness/devopness/pull/1673) [`fcb97e2`](https://github.com/devopness/devopness/commit/fcb97e2f616d550fd4e17e96ecb137785b96b8c9) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Fix ActionTarget Model to include ID prop

## 2.163.6

### Patch Changes

- [#1660](https://github.com/devopness/devopness/pull/1660) [`2038a77`](https://github.com/devopness/devopness/commit/2038a77aa7b3c971951483c03b2f68e12ef88c36) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Fix the Action Type Enum to include Rotate Key

## 2.163.5

### Patch Changes

- [#1658](https://github.com/devopness/devopness/pull/1658) [`3753d85`](https://github.com/devopness/devopness/commit/3753d858c017a1f08a3c2310fe497243061d503a) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Fix issues in sdk's models

## 2.163.4

### Patch Changes

- [#1653](https://github.com/devopness/devopness/pull/1653) [`934c4c4`](https://github.com/devopness/devopness/commit/934c4c48567cea490afd68c29fafb84acf17b7b0) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Fix documentation of Action Resource Data

## 2.163.3

### Patch Changes

- [#1651](https://github.com/devopness/devopness/pull/1651) [`7fa10ba`](https://github.com/devopness/devopness/commit/7fa10ba49132e899f143435f7434026e8a16eee8) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Remove unused 'provider_id' field from ActionDeploymentContent Model

## 2.163.2

### Patch Changes

- [#1643](https://github.com/devopness/devopness/pull/1643) [`429c6d6`](https://github.com/devopness/devopness/commit/429c6d6686084c07f953ca58f98d60d69a6ab9d5) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Fix server status field type

## 2.163.1

### Patch Changes

- [#1632](https://github.com/devopness/devopness/pull/1632) [`bcbfb36`](https://github.com/devopness/devopness/commit/bcbfb36b947143134c0c6b8f705f6cc5401d3a6a) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Add Azure Service to Credential and Provider List

## 2.163.0

### Minor Changes

- [#1587](https://github.com/devopness/devopness/pull/1587) [`f30e7be`](https://github.com/devopness/devopness/commit/f30e7be9d66de180a4e2caef2acb5cc190104729) Thanks [@Diegiwg](https://github.com/Diegiwg)!

  ## ⚠️ Breaking Change

  ### What changed?

  All `<ResourceType>` services that were previously accessed through the `EnvironmentService` (such as `applications`) have been moved to their respective standalone services (e.g., `ApplicationService`). Properties like `application` no longer exist in `EnvironmentService`.

  ### Why was this change made?

  This refactor simplifies the SDK structure by consolidating all `<ResourceType>` methods into their respective services. It eliminates redundancy, improves maintainability, and makes the SDK more intuitive and aligned with common API design principles.

  ### Previous usage example

  Previously, creating an application required accessing the method through `environment.application`:

  ```ts
  const apiClient = new DevopnessApiClient();
  const options = await apiClient.environment.application.addEnvironmentApplication();
  ```

  ### New usage example

  Now, all application-related methods are available directly under `application`:

  ```ts
  const apiClient = new DevopnessApiClient();
  const options = await apiClient.application.addEnvironmentApplication();
  ```

  ### Impact & Migration Guide

  Update all references that use `environment.<resourceType>` to the new direct service call format.
  For example:

  ```ts
  // Before
  apiClient.environment.application.listEnvironmentApplications();

  // After
  apiClient.application.listEnvironmentApplications();
  ```

  Repeat this migration for all affected `<ResourceType>` services.

## 2.162.2

### Patch Changes

- [#1573](https://github.com/devopness/devopness/pull/1573) [`5ffe0f5`](https://github.com/devopness/devopness/commit/5ffe0f5cd5d67ab5c29b476194a9c05c9b0b2bdb) Thanks [@Diegiwg](https://github.com/Diegiwg)! - add url_slug in user-relation model

- [#1573](https://github.com/devopness/devopness/pull/1573) [`5ffe0f5`](https://github.com/devopness/devopness/commit/5ffe0f5cd5d67ab5c29b476194a9c05c9b0b2bdb) Thanks [@Diegiwg](https://github.com/Diegiwg)! - add version of action-relation model without resource field

## 2.162.1

### Patch Changes

- [#1549](https://github.com/devopness/devopness/pull/1549) [`0302fb6`](https://github.com/devopness/devopness/commit/0302fb6671ae865b47ba1bd202dfe6d5b236c3d0) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Fix type of 'ID' field in UserUpdate

## 2.162.0

### Minor Changes

- [#1536](https://github.com/devopness/devopness/pull/1536) [`147c541`](https://github.com/devopness/devopness/commit/147c5411bfd29c0324584ad41ee60f07f5c74c76) Thanks [@Diegiwg](https://github.com/Diegiwg)!

  ## ⚠️ Breaking Change

  ### What changed?

  All static data services have been consolidated into `StaticService`, removing individual static service properties like `applicationOptions`.

  ### Why was this change made?

  This refactor simplifies the SDK structure by consolidating all static data retrieval methods into a single service. This reduces redundancy, improves maintainability, and ensures a more intuitive API design.

  ### How was it used before?

  Previously, retrieving static data required calling specific static services, such as:

  ```ts
  const apiClient = new DevopnessApiClient();
  const options = await apiClient.static.applicationOptions.getStaticApplicationOptions();
  ```

  ### How should it be used now?

  Now, all static data methods are centralized under `StaticService`:

  ```ts
  const apiClient = new DevopnessApiClient();
  const options = await apiClient.static.getStaticApplicationOptions();
  ```

  ### Impact & Migration

  Replace all occurrences of static service calls, e.g., `static.applicationOptions.getStaticApplicationOptions()` with `static.getStaticApplicationOptions()`.

- [#1536](https://github.com/devopness/devopness/pull/1536) [`147c541`](https://github.com/devopness/devopness/commit/147c5411bfd29c0324584ad41ee60f07f5c74c76) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Added resource summary in organization get and list methods

## 2.161.1

### Patch Changes

- [#1532](https://github.com/devopness/devopness/pull/1532) [`43e8ef1`](https://github.com/devopness/devopness/commit/43e8ef1ac3dea78f4afa7276f56a019916602dc7) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Expose organization service in Devopness API

## 2.161.0

### Minor Changes

- [#1530](https://github.com/devopness/devopness/pull/1530) [`09b7be4`](https://github.com/devopness/devopness/commit/09b7be4d81b96da798c77f722771c7b9c41434d2) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Add Support for Organizations

  Include methods to:

  - Create Organization
  - List Organizations
  - Get Organization
  - Update Organization
  - Get Organization Activity
  - Get Organization Environments
  - Get Organization Projects
  - Create Project to Organization

## 2.160.0

### Minor Changes

- [#1458](https://github.com/devopness/devopness/pull/1458) [`509d2fa`](https://github.com/devopness/devopness/commit/509d2fa226a680f5e7427014c944228d487b35ef) Thanks [@Diegiwg](https://github.com/Diegiwg)! - 🚨 Breaking Changes

  - Removed the direct _team_memberships_ relation from EnvironmentRelation and ArchivedEnvironmentRelation.

  🔄 Changes

  - Added the _resource_summary_ field to the EnvironmentRelation and ArchivedEnvironmentRelation.

  📌 Reason for Changes

  The _resource_summary_ field centralizes summary information about linked resources, replacing explicit relations with a standardized summary format.

  To retrieve a full list of team memberships, use the appropriate SDK method.

  If you need to determine the number of linked team memberships, use:

  ```ruby
    environment
      .resource_summary['team-membership']
        .summary
        .count
  ```

## 2.159.0

### Minor Changes

- [#1453](https://github.com/devopness/devopness/pull/1453) [`dc153a7`](https://github.com/devopness/devopness/commit/dc153a72bdd07d3f209f22ee11309c2b427784a6) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Added methods to delete and reject team invitations
  - `deleteTeamInvitation`: Allows to cancel a pending team invitation
  - `rejectTeamInvitation`: Allows to reject a pending team invitation

## 2.158.0

### Minor Changes

- [#1422](https://github.com/devopness/devopness/pull/1422) [`9386735`](https://github.com/devopness/devopness/commit/93867352ab65ff6e129ed13e5e372be6767019f8) Thanks [@Diegiwg](https://github.com/Diegiwg)!

  🚨 Breaking Changes

  - Removed: Direct resource relation fields from the Environment model:
    - applications
    - credentials
    - cron_jobs
    - daemons
    - network_rules
    - networks
    - servers
    - services
    - ssh_keys
    - ssl_certificates
    - virtual_hosts

  🔄 Changes

  - Added: resource_summary field to the Environment model.

  📌 Reason for Changes

  The resource_summary field centralizes summary information about linked resources, replacing explicit relations with a standardized summary format.

  This change enhances efficiency by reducing response payload size while still providing resource count details.

  Each entry in resource_summary includes:

  - resource_type: The singular identifier of the resource.
  - resource_type_plural: The plural form of the resource type.
  - resource_type_human_readable: A user-friendly singular name.
  - resource_type_plural_human_readable: A user-friendly plural name.
  - summary.count: The number of linked resources.

  To retrieve full resource lists, use the appropriate SDK methods instead of relying on the Environment model.

  If the goal is to determine the number of linked resources, use:

  ```ruby
    environment
      .resource_summary
      .{resource-type}
      .summary
      .count
  ```

- [#1422](https://github.com/devopness/devopness/pull/1422) [`9386735`](https://github.com/devopness/devopness/commit/93867352ab65ff6e129ed13e5e372be6767019f8) Thanks [@Diegiwg](https://github.com/Diegiwg)!

  🔄 Changes

  - Added: resource_summary field to the ProjectRelation model.

  📌 Reason for Changes

  The resource_summary field provides a structured summary of linked resources (environments, teams, and roles) within a project relation.

  This ensures efficient access to resource counts without exposing full lists.

  Each entry in resource_summary includes:

  - resource_type: The singular identifier of the resource.
  - resource_type_plural: The plural form of the resource type.
  - resource_type_human_readable: A user-friendly singular name.
  - resource_type_plural_human_readable: A user-friendly plural name.
  - summary.count: The number of linked resources.

  For resource counts, use:

  ```ruby
    projectRelation
      .resource_summary
      .{resource-type}
      .summary
      .count
  ```

- [#1422](https://github.com/devopness/devopness/pull/1422) [`9386735`](https://github.com/devopness/devopness/commit/93867352ab65ff6e129ed13e5e372be6767019f8) Thanks [@Diegiwg](https://github.com/Diegiwg)

  🚨 Breaking Changes

  - Removed: environments, teams, and roles fields from the Project model.

  🔄 Changes

  - Added: resource_summary field to the Project model.

  📌 Reason for Changes

  The resource_summary field centralizes summary information about linked resources (environments, teams, and roles) within a project.

  Each resource in resource_summary is an object containing:

  - resource_type: Identifies the resource type.
  - resource_type_plural: Identifies the resource type in plural form.
  - resource_type_human_readable: Identifies the resource type in human readable form.
  - resource_type_plural_human_readable: Identifies the resource type in plural form in human readable form.
  - summary.count: Represents the number of linked resources.

  To retrieve full lists of environments, teams, or roles, use the appropriate SDK methods instead of relying on the Project model.

  If the goal is to determine the number of linked resources, use:

  ```ruby
    project
      .resource_summary
      .{resource-type}
      .summary
      .count
  ```

## 2.157.0

### Minor Changes

- [#1348](https://github.com/devopness/devopness/pull/1348) [`ac040c7`](https://github.com/devopness/devopness/commit/ac040c71a8b8dda6ddc9f83fbedbdaa2249c1511) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Introduced the 'linked_resources' field in 'ServerEnvironmentCreate', allowing users to specify associated resources at the time of server creation

  This improvement provides better flexibility for defining resource dependencies when provisioning new servers.

## 2.156.0

### Minor Changes

- [#1325](https://github.com/devopness/devopness/pull/1325) [`8d936f0`](https://github.com/devopness/devopness/commit/8d936f028a36cfe3220a61d9c879902463272a02) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Add **programming_language_human_readable** and **framework_human_readable** to Application Models

## 2.155.0

### Minor Changes

- [#1298](https://github.com/devopness/devopness/pull/1298) [`6e2ccd8`](https://github.com/devopness/devopness/commit/6e2ccd8d093d3d7b5fafc8ca0cce4b3b5323008c) Thanks [@Diegiwg](https://github.com/Diegiwg)! - **Breaking Change:** Renamed `allow_custom_steps` property to `is_user_managed` in `PipelineSettings` interface.

  - The new property indicates whether the user has permission to see and manage the pipeline for the resource operation.

- [#1298](https://github.com/devopness/devopness/pull/1298) [`6e2ccd8`](https://github.com/devopness/devopness/commit/6e2ccd8d093d3d7b5fafc8ca0cce4b3b5323008c) Thanks [@Diegiwg](https://github.com/Diegiwg)! - **Breaking Change:** Removed the deprecated `is_auto_generated` property from both `Pipeline` and `PipelineRelation` interfaces as it's no longer used by the Devopness API.

## 2.154.1

### Patch Changes

- [#1292](https://github.com/devopness/devopness/pull/1292) [`fb453cf`](https://github.com/devopness/devopness/commit/fb453cfcb3b8a670c6a47bfbff6473bc818c0de9) Thanks [@souz4-my](https://github.com/souz4-my)! - **Add** `team_memberships` field to `EnvironmentRelation` and `ArquivedEnvironmentRelation` models

- [#1292](https://github.com/devopness/devopness/pull/1292) [`fb453cf`](https://github.com/devopness/devopness/commit/fb453cfcb3b8a670c6a47bfbff6473bc818c0de9) Thanks [@souz4-my](https://github.com/souz4-my)! - **Change** `credentials` field type in `Server` model to nullable

- [#1276](https://github.com/devopness/devopness/pull/1276) [`96a2010`](https://github.com/devopness/devopness/commit/96a2010f630d5bc037193d0962f3113d2ca1aa3e) Thanks [@Diegiwg](https://github.com/Diegiwg)! - **Remove** deprecated `environment_id` field from service operation models

## 2.154.0

### Minor Changes

- [#1256](https://github.com/devopness/devopness/pull/1256) [`60901a2`](https://github.com/devopness/devopness/commit/60901a29c4a7595afdc496405518f03d2580de0c) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Added the 'credential' field to the Networks listing

- [#1256](https://github.com/devopness/devopness/pull/1256) [`60901a2`](https://github.com/devopness/devopness/commit/60901a29c4a7595afdc496405518f03d2580de0c) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Added the 'last action' field to the Networks listing

- [#1256](https://github.com/devopness/devopness/pull/1256) [`60901a2`](https://github.com/devopness/devopness/commit/60901a29c4a7595afdc496405518f03d2580de0c) Thanks [@Diegiwg](https://github.com/Diegiwg), [@souz4-my](https://github.com/souz4-my), [@jfoliveira](https://github.com/jfoliveira)! - Rename the action 'Server Setup' to 'Server Configure' to ensure consistency with the messages displayed to the user during its execution

- [#1256](https://github.com/devopness/devopness/pull/1256) [`60901a2`](https://github.com/devopness/devopness/commit/60901a29c4a7595afdc496405518f03d2580de0c) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Add documentation about 'variable description' max length

## 2.153.0

### Minor Changes

- [#1182](https://github.com/devopness/devopness/pull/1182) [`81cf94d`](https://github.com/devopness/devopness/commit/81cf94d218c45f42feff1724938922df8f574af5) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Add support to Ubuntu 24.04 🎉

## 2.152.0

### Minor Changes

- [#1087](https://github.com/devopness/devopness/pull/1087) [`10f296c`](https://github.com/devopness/devopness/commit/10f296cb5334e40b4c41e28e0fbdeef1748eed75) Thanks [@souz4-my](https://github.com/souz4-my)! - - Added `description` field to `ActionStep` model, so users can understand what's the purpose of a custom pipeline step created by a team member

- [#1087](https://github.com/devopness/devopness/pull/1087) [`10f296c`](https://github.com/devopness/devopness/commit/10f296cb5334e40b4c41e28e0fbdeef1748eed75) Thanks [@Diegiwg](https://github.com/Diegiwg)! - - Add operation server:rotate-key

## 2.151.0

### Minor Changes

- [#1061](https://github.com/devopness/devopness/pull/1061) [`d917573`](https://github.com/devopness/devopness/commit/d917573f811c25f51356830e4808e0e4d9764ccf) Thanks [@Diegiwg](https://github.com/Diegiwg)! - **Add** Azure RM in `CloudProviderServices` highlighting support for Azure RM as a cloud service

- [#1061](https://github.com/devopness/devopness/pull/1061) [`d917573`](https://github.com/devopness/devopness/commit/d917573f811c25f51356830e4808e0e4d9764ccf) Thanks [@Diegiwg](https://github.com/Diegiwg)! - **Add** the `region_human_readable` field to `SubnetProvisionInput` providing users with more context about the selected region

- [#1063](https://github.com/devopness/devopness/pull/1063) [`e8d5df6`](https://github.com/devopness/devopness/commit/e8d5df641b684ceaf9232c5803f5181851d2a357) Thanks [@souz4-my](https://github.com/souz4-my)! - Enhancements to Pipeline Step creation and editing

  - The `Name` field is now optional (nullable) when creating/editing a Pipeline Step.
  - Added a `Description` field for creating/editing Pipeline Steps, also optional (nullable).

- [#1061](https://github.com/devopness/devopness/pull/1061) [`d917573`](https://github.com/devopness/devopness/commit/d917573f811c25f51356830e4808e0e4d9764ccf) Thanks [@Diegiwg](https://github.com/Diegiwg)! - **Create** Azure-specific models for `SubnetProvisionInput` highlighting support for Azure as a cloud provider

## 2.150.0

### Minor Changes

- [#1038](https://github.com/devopness/devopness/pull/1038) [`44f5126`](https://github.com/devopness/devopness/commit/44f5126ac03d52254d413e28cddfe03e4f9bd00a) Thanks [@souz4-my](https://github.com/souz4-my)! - **Add** the `is_auto_generated` field in Pipeline models to help users identify whether a pipeline was automatically generated by Devopness

- [#1038](https://github.com/devopness/devopness/pull/1038) [`44f5126`](https://github.com/devopness/devopness/commit/44f5126ac03d52254d413e28cddfe03e4f9bd00a) Thanks [@souz4-my](https://github.com/souz4-my)! - **Add** support for _OS Environment Variables (os-env-var)_ as a new target for application variables, expanding configuration options. This functionality is accessible via the _variable_targets_ field in the ApplicationOptions model.

- [#1038](https://github.com/devopness/devopness/pull/1038) [`44f5126`](https://github.com/devopness/devopness/commit/44f5126ac03d52254d413e28cddfe03e4f9bd00a) Thanks [@souz4-my](https://github.com/souz4-my)! - **Rename** AWS credential fields to align with AWS tool standards (e.g., CLI):

  - `access_key` → `access_key_id`
  - `secret` → `secret_access_key`

- [#1038](https://github.com/devopness/devopness/pull/1038) [`44f5126`](https://github.com/devopness/devopness/commit/44f5126ac03d52254d413e28cddfe03e4f9bd00a) Thanks [@Diegiwg](https://github.com/Diegiwg)! - **Add** the `region_human_readable` field to `NetworkProvisionInput` and `ServerProvisionInput`, providing users with more context about the selected region

- [#1038](https://github.com/devopness/devopness/pull/1038) [`44f5126`](https://github.com/devopness/devopness/commit/44f5126ac03d52254d413e28cddfe03e4f9bd00a) Thanks [@Diegiwg](https://github.com/Diegiwg)! - **Create** Azure-specific models for `NetworkProvisionInput` and `ServerProvisionInput`, highlighting support for Azure as a cloud provider

- [#1038](https://github.com/devopness/devopness/pull/1038) [`44f5126`](https://github.com/devopness/devopness/commit/44f5126ac03d52254d413e28cddfe03e4f9bd00a) Thanks [@Diegiwg](https://github.com/Diegiwg)! - **Update** Variables to return `value = null` instead of `value = *****` when `hidden = true`. `value` is now `nullable` field in `Variable` models. This change helps users avoid overriding hidden variables values with **\*** when updating

## 2.149.0

### Minor Changes

- [#1028](https://github.com/devopness/devopness/pull/1028) [`07e005a`](https://github.com/devopness/devopness/commit/07e005a0895219caa764af6ff9112cd533b2dc9f) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Remove **action_type** field from **HookPipelineCreate** and **HookUpdate** models

- [#1028](https://github.com/devopness/devopness/pull/1028) [`07e005a`](https://github.com/devopness/devopness/commit/07e005a0895219caa764af6ff9112cd533b2dc9f) Thanks [@souz4-my](https://github.com/souz4-my)! - Rename **auto_generated** field to **is_auto_generated** in models:

  - CronJob
  - CronJobRelation
  - Daemon
  - DaemonRelation
  - Hook
  - HookRelation
  - NetworkRule
  - NetworkRuleRelation
  - Service
  - ServiceRelation

- [#1028](https://github.com/devopness/devopness/pull/1028) [`07e005a`](https://github.com/devopness/devopness/commit/07e005a0895219caa764af6ff9112cd533b2dc9f) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Update operations in **ActionType** enum

- [#1028](https://github.com/devopness/devopness/pull/1028) [`07e005a`](https://github.com/devopness/devopness/commit/07e005a0895219caa764af6ff9112cd533b2dc9f) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Update list of services available in SDK

## 2.148.0

### Minor Changes

- [#1016](https://github.com/devopness/devopness/pull/1016) [`1203b71`](https://github.com/devopness/devopness/commit/1203b71f0d5e8fc22251594d7f3f70174622838c) Thanks [@souz4-my](https://github.com/souz4-my)!
  - Add **target_human_readable** property to the _Variable_ model
  - Add **target_human_readable** property to the _VariableRelation_ model
