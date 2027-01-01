# @devopness/sdk-python

## 2.8.21

### Patch Changes

- [#4194](https://github.com/devopness/devopness/pull/4194) [`dd312db`](https://github.com/devopness/devopness/commit/dd312dbd75b4d82afb99e1983b87fd62c081d3ca) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Show the effective RBAC permissions required by each API operation in the generated service method docstrings. Developers can check the requirements in their editor or with `help()` before calling an endpoint, including dynamic placeholders and authenticated endpoints with no RBAC requirement.

  ```py
  from devopness.services.application_service import ApplicationService

  help(ApplicationService.delete_application)
  ## Required Permissions:
  #     - `application:delete`
  #     - `application:read`
  #     - `application:update`
  ```

## 2.8.20

### Patch Changes

- [#4170](https://github.com/devopness/devopness/pull/4170) [`050c3b9`](https://github.com/devopness/devopness/commit/050c3b99f10184dc6b30e63b90df7a16e8697c8e) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Run a non-interactive shell command on a server with `devopness.servers.run_command_server(server_id, server_run_command)` (sync and async). Pass `command` (required string), `run_as_user` (`"devopness"`), and optionally `trigger_comment`. The `204` response has no body; `action_id` on `DevopnessResponse` gives the new Action ID. `ActionType.RUN_COMMAND` (`"run_command"`) is available for Action type checks.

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

## 2.8.19

### Patch Changes

- [#4017](https://github.com/devopness/devopness/pull/4017) [`27b94c7`](https://github.com/devopness/devopness/commit/27b94c70c6cfcd94d7cd0e7a4a69a033e289533f) Thanks [@Asif12as](https://github.com/Asif12as)! - `page_count` is deprecated in favor of `pagination.page_count`. Its value and behavior are unchanged, so no code changes are required.

  List responses now tell you which page you just read, how many pages exist, and whether more items follow. Callers building list UIs or agents can keep advancing while `pagination.has_more_items` is true instead of parsing the `Link` header themselves. `per_page` is the requested `per_page` and is `None` when the request did not set one; a response without a `Link` header reports page 1 of 1 with `has_more_items=False`.

  ```py
  response = devopness.applications.list_environment_applications(2, page=1, per_page=15)

  response.pagination  # Pagination(current_page=1, per_page=15, page_count=5, has_more_items=True)
  ```

## 2.8.18

### Patch Changes

- [#4081](https://github.com/devopness/devopness/pull/4081) [`b70ebc7`](https://github.com/devopness/devopness/commit/b70ebc78799022452c450e88ad27786381ee49a2) Thanks [@pratik340](https://github.com/pratik340)! - The Python SDK now imports and constructs its client configuration even when installed package metadata is unavailable, using an `unknown` user-agent version fallback instead of raising.

## 2.8.17

### Patch Changes

- [#4072](https://github.com/devopness/devopness/pull/4072) [`0850d98`](https://github.com/devopness/devopness/commit/0850d980ad453690ef532134b95d8d4b515b1016) Thanks [@devopness-automations](https://github.com/devopness-automations)! - The `status` filter on `ListActionsFilterParameter`, `ListEnvironmentActionsFilterParameter`, and `ListEnvironmentActionsByResourceTypeFilterParameter` now takes `ActionStatus` or one of its supported string values instead of any string, so unknown statuses are caught by type checkers before the request is sent. Replace arbitrary strings with `ActionStatus.QUEUED` or a supported literal such as `"queued"`.

  ```py
  from devopness.models import ActionStatus, ListActionsFilterParameter

  actions = devopness.actions.list_actions(
      filter=ListActionsFilterParameter(status=ActionStatus.QUEUED),
  )
  ```

- [#4072](https://github.com/devopness/devopness/pull/4072) [`0850d98`](https://github.com/devopness/devopness/commit/0850d980ad453690ef532134b95d8d4b515b1016) Thanks [@devopness-automations](https://github.com/devopness-automations)! - `provider_code` and `provider_type` on `list_environment_credentials` and `list_organization_credentials` (sync and async) now take `ProviderCode`/`ProviderType` or their supported string values instead of arbitrary strings, so unsupported filters are caught by type checkers before the request is sent. Replace arbitrary strings with the matching enums or a supported literal such as `"aws"`.

  ```py
  from devopness.models import CloudProviderCode, ProviderType

  credentials = devopness.credentials.list_environment_credentials(
      environment_id,
      provider_code=ProviderCode.AWS,
      provider_type=ProviderType.CLOUD_PROVIDER,
  )
  ```

- [#4072](https://github.com/devopness/devopness/pull/4072) [`0850d98`](https://github.com/devopness/devopness/commit/0850d980ad453690ef532134b95d8d4b515b1016) Thanks [@devopness-automations](https://github.com/devopness-automations)! - `filter_by` on `list_team_memberships` (sync and async) now takes `TeamMembershipFilterBy` or one of its supported string values instead of any string, so invalid link types are caught by type checkers before the request is sent. Replace arbitrary strings with `TeamMembershipFilterBy.PROJECT` or a supported literal such as `"project"`.

  ```py
  from devopness.models import TeamMembershipFilterBy

  memberships = devopness.teams.list_team_memberships(
      team_id,
      filter_by=TeamMembershipFilterBy.PROJECT,
  )
  ```

## 2.8.16

### Patch Changes

- [#4069](https://github.com/devopness/devopness/pull/4069) [`ccb70a0`](https://github.com/devopness/devopness/commit/ccb70a00a764665514c84b14e6b090e565771ff5) Thanks [@devopness-automations](https://github.com/devopness-automations)! - `resource_type` on `list_search_resources` (sync and async) now takes `SearchResourceType` or one of its supported string values instead of any string, so invalid search filters are caught by type checkers before the request is sent. Replace arbitrary strings with `SearchResourceType.PROJECT` or a supported literal such as `"project"`.

  ```py
  from devopness.models import SearchResourceType

  results = devopness.search.list_search_resources(
      organization_id,
      "database",
      SearchResourceType.PROJECT,
  )
  ```

## 2.8.15

### Patch Changes

- [#4051](https://github.com/devopness/devopness/pull/4051) [`da61ddf`](https://github.com/devopness/devopness/commit/da61ddf7019b6afb8c882c040a40ec640b77911a) Thanks [@akysil](https://github.com/akysil)! - Python SDK contributors can find the lint, format, and unit test commands in the README's Development section without looking up the Makefile targets. For example, run `make test-unit` from `packages/sdks/python` to verify a local change.

- [#4054](https://github.com/devopness/devopness/pull/4054) [`0677945`](https://github.com/devopness/devopness/commit/06779459f2e95c59041cdc4ec75416c9e58a9fbe) Thanks [@goat3101](https://github.com/goat3101)! - Support `with` on `DevopnessClient` and `async with` on `DevopnessClientAsync` so the underlying HTTP client is closed automatically when exiting the context block, including when an exception is raised.

- [#4056](https://github.com/devopness/devopness/pull/4056) [`a76497a`](https://github.com/devopness/devopness/commit/a76497aa1762d779d18f567310bdf894b2755a17) Thanks [@flaviomartil](https://github.com/flaviomartil)! - Update the README examples to use `with` on `DevopnessClient` and `async with` on `DevopnessClientAsync` so the client is closed automatically when the block ends. Readers copying the examples no longer need a `try`/`finally` block with `close()` or `aclose()`. Existing code that closes the client manually continues to work, so no migration action is required.

  ```py
  with DevopnessClient(config) as devopness:
      current_user = devopness.users.get_user_me()
  ```

- [#4067](https://github.com/devopness/devopness/pull/4067) [`0754c53`](https://github.com/devopness/devopness/commit/0754c534706d7680ccff6d26da22c9464610de47) Thanks [@shahmirerror](https://github.com/shahmirerror)! - PyPI users can now see Python 3.14 and 3.15 in the supported version list and open the SDK documentation, issues, and changelog from the project links. For example, select Documentation on the `devopness` PyPI page to read the Python SDK usage guide. No application changes are required.

## 2.8.14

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

## 2.8.13

### Patch Changes

- [#3991](https://github.com/devopness/devopness/pull/3991) [`e81c4ca`](https://github.com/devopness/devopness/commit/e81c4ca2d8c5b1265b5f48dc3beb2192e8c022c3) Thanks [@pratik340](https://github.com/pratik340)! - Fix the Python SDK to handle non-array JSON response bodies for `list[Model]` deserialization gracefully. Previously, when a `list[Model]` endpoint returned a 2xx body that was not a JSON array (e.g. `null`, a number, an object, or a string), the response parser raised an uncaught `TypeError: 'X' object is not iterable` with no endpoint, model, or payload context — in both strict and non-strict validation modes. The failure now routes into the existing deserialization error path: a warning names the expected item model and the received JSON type, and the raw response body is returned, consistent with the handling of malformed primitive bodies.

- [#3968](https://github.com/devopness/devopness/pull/3968) [`0c09c17`](https://github.com/devopness/devopness/commit/0c09c171ee64f727cf34d2d8f3122dab6e667695) Thanks [@pratik340](https://github.com/pratik340)! - Fix the Python SDK to recognize token-change endpoints (`/users/login`, `/users/refresh-token`) when the configured `base_url` contains a path prefix. Previously, with a prefixed `base_url` (e.g. `https://example.com/api/v1`) and `auto_refresh_token` enabled, the client could recurse through its own request hook until a `RecursionError` on the first request, and the fresh access token returned by a successful login response was silently discarded.

## 2.8.12

### Patch Changes

- [#3957](https://github.com/devopness/devopness/pull/3957) [`6ce34a8`](https://github.com/devopness/devopness/commit/6ce34a899a2b550be94a09cce8c4b7b5a37581d4) Thanks [@pratik340](https://github.com/pratik340)! - Fix URL path parameter encoding in the Python SDK: caller-supplied path parameter values are now percent-encoded (including `.`, `..`, `/`, `?`, and `#`), so reserved characters can no longer alter path segments, query strings, fragments, or endpoint routing.

## 2.8.11

### Patch Changes

- [#3899](https://github.com/devopness/devopness/pull/3899) [`12a07c6`](https://github.com/devopness/devopness/commit/12a07c60f0e8dad8ad98dd1ab39b4118ff30837d) Thanks [@pratik340](https://github.com/pratik340)! - Fix pickle and copy serialization for DevopnessApiError and DevopnessNetworkError.

## 2.8.10

### Patch Changes

- [#3917](https://github.com/devopness/devopness/pull/3917) [`de76b8f`](https://github.com/devopness/devopness/commit/de76b8f50110d848032e3c6b893f17d49b5257f9) Thanks [@pratik340](https://github.com/pratik340)! - Fix the Python SDK to handle malformed primitive (`int`/`float`) and invalid UTF-8 response bodies gracefully, instead of raising a bare `ValueError`.

- [#3916](https://github.com/devopness/devopness/pull/3916) [`6b839dc`](https://github.com/devopness/devopness/commit/6b839dcb0a9cc8f9947a0ad20f4edff7bfdbbcc4) Thanks [@pratik340](https://github.com/pratik340)! - Fix SDK model serialization to use API contract field names (aliases), so generated fields like `var_field` are emitted as `field` in `to_dict()`, `to_json()` and request payloads.

## 2.8.9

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

## 2.8.8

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

## 2.8.7

### Patch Changes

- [#3844](https://github.com/devopness/devopness/pull/3844) [`f7bdd3f`](https://github.com/devopness/devopness/commit/f7bdd3f4b9f28582fb1dc2d0f6f5c0c40b0e207f) Thanks [@devopness-automations](https://github.com/devopness-automations)! - Fixed incoming hook triggers so you can send the payload that should reach the hook.

  ```python
  from devopness import DevopnessClient

  devopness = DevopnessClient()

  devopness.hooks.trigger_hook(
      hook_id,
      {
          "event_id": 123,
          "title": "Fix login flow",
      },
  )
  ```

## 2.8.6

### Patch Changes

- [#3819](https://github.com/devopness/devopness/pull/3819) [`70ff0d6`](https://github.com/devopness/devopness/commit/70ff0d69c36446a1d2053033c35fe4cc09f34194) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Fix the SDK to handle API errors that return a single value, like `30`, instead of a list.

## 2.8.5

### Patch Changes

- [#3644](https://github.com/devopness/devopness/pull/3644) [`ff70f0a`](https://github.com/devopness/devopness/commit/ff70f0aa2b6634d26bb38d1346aa5152633c45fc) Thanks [@devopness-automations](https://github.com/devopness-automations)! - Added Search, which lets you find resources you can access by name inside a specific organization.

  Configure your API token and organization slug, then try this right away:

  ```py
  from devopness import DevopnessClient

  devopness = DevopnessClient({"api_token": "your-api-token"})

  results = devopness.search.list_search_resources(
      "your-organization-slug",
      "app",
      "application",
  )
  ```

## 2.8.4

### Patch Changes

- [#3626](https://github.com/devopness/devopness/pull/3626) [`ff79526`](https://github.com/devopness/devopness/commit/ff79526de62978f36005315cb1eaafdec3f654cd) Thanks [@devopness-automations](https://github.com/devopness-automations)! - Updated the `filter` field examples in methods that support filters so they only show real example values.

## 2.8.3

### Patch Changes

- [#3614](https://github.com/devopness/devopness/pull/3614) [`f6e5578`](https://github.com/devopness/devopness/commit/f6e55783f062df388f383ac6b5cfd1ef3475f23c) Thanks [@devopness-automations](https://github.com/devopness-automations)! - Added support for filtering by `name` in the Environment Application List endpoint (`/environments/<id>/applications?filter[name]=<value>`) and SDK methods.

## 2.8.2

### Patch Changes

- [#3605](https://github.com/devopness/devopness/pull/3605) [`63f05b4`](https://github.com/devopness/devopness/commit/63f05b4ba1603f94d17e3325f51a59b75907f320) Thanks [@Diegiwg](https://github.com/Diegiwg)!

  #### Improved SDK resource management

  The SDK now reuses a shared HTTP connection across services, reducing memory usage and connection overhead.

  Added `close()` and `aclose()` methods for proper resource cleanup.

  Use `close()` in synchronous code and `aclose()` in asynchronous code when the SDK client is no longer needed.

## 2.8.1

### Patch Changes

- [#3551](https://github.com/devopness/devopness/pull/3551) [`a36c20a`](https://github.com/devopness/devopness/commit/a36c20a8c640383df91850881f6bead670069be2) Thanks [@devopness-automations](https://github.com/devopness-automations)! - Update the description for the user activity endpoint in the API docs and SDKs.

## 2.8.0

### Minor Changes

- [#3511](https://github.com/devopness/devopness/pull/3511) [`7db7787`](https://github.com/devopness/devopness/commit/7db7787884e7359c572296f3e1bf3819bf81f48f) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Fix client state sharing in `DevopnessClient`.

  You can now create multiple clients in the same runtime, and each one keeps its own runtime state.

## 2.7.2

### Patch Changes

- [#3504](https://github.com/devopness/devopness/pull/3504) [`c26fa57`](https://github.com/devopness/devopness/commit/c26fa571f33f7d237aecca78f945d7f4db728e25) Thanks [@sirelves](https://github.com/sirelves)! - Report Devopness SDK errors instead of `AttributeError` and `UnboundLocalError` when the SDK is used before a client is created, or when a request body has an unsupported type.

## 2.7.1

### Patch Changes

- [#3470](https://github.com/devopness/devopness/pull/3470) [`0223644`](https://github.com/devopness/devopness/commit/0223644911db56c8cca54f66480edd6825e17fb3) Thanks [@devopness-automations](https://github.com/devopness-automations)! - Expose the new server instance spec fields, `memory` and `vcpus`, in the generated SDK models so clients can inspect the selected machine shape when provisioning servers.

## 2.7.0

### Minor Changes

- [#3451](https://github.com/devopness/devopness/pull/3451) [`dd6955b`](https://github.com/devopness/devopness/commit/dd6955b5f0575c4e3e236a2e4ba05fc440366984) Thanks [@devopness-automations](https://github.com/devopness-automations)! - Added support for `filter` query parameters in list endpoints for **Actions** and **Environment Actions**.

  ### Example Usage

  ```python
  from devopness import DevopnessClient

  devopness = DevopnessClient()

  actions = devopness.actions.list_actions(
      page=1,
      per_page=20,
      filter={
          "organization_id": 123,
          "project_id": 456,
          "status": "queued",
      },
  )

  environment_actions = devopness.environments_actions.list_environment_actions(
      environment_id=environment_id,
      page=1,
      per_page=20,
      filter={
          "resource_type": "application",
          "resource_id": 321,
          "status": "completed",
      },
  )
  ```

  If the filter object is omitted, the methods keep their previous behavior and return the unfiltered list.

## 2.6.5

### Patch Changes

- [#3397](https://github.com/devopness/devopness/pull/3397) [`1e995bc`](https://github.com/devopness/devopness/commit/1e995bce4389aa8558de00ccf8c263e800f551fc) Thanks [@devopness-automations](https://github.com/devopness-automations)! - Add support for applying application templates by template ID or raw template manifest, including dry-run validation.

## 2.6.4

### Patch Changes

- [#3385](https://github.com/devopness/devopness/pull/3385) [`9d21f3d`](https://github.com/devopness/devopness/commit/9d21f3d25a4a80ef3149648fd84a0900aa5adf88) Thanks [@devopness-automations](https://github.com/devopness-automations)! - Fix the "Add Application" method and add a specific method to create an application using templates (applyTemplateEnvironmentApplication).

## 2.6.3

### Patch Changes

- [#3352](https://github.com/devopness/devopness/pull/3352) [`983ace3`](https://github.com/devopness/devopness/commit/983ace3d58148c108096f2438f3222805090fdf8) Thanks [@devopness-automations](https://github.com/devopness-automations)! - Add support for Application Templates

## 2.6.2

### Patch Changes

- [#3286](https://github.com/devopness/devopness/pull/3286) [`9a611b2`](https://github.com/devopness/devopness/commit/9a611b27362e36ed90fe0987cb4d5ac4a17475c4) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Expose the Action Context - Organization, Project, Environment - in endpoints that return a list of actions like GET /actions

## 2.6.1

### Patch Changes

- [#3273](https://github.com/devopness/devopness/pull/3273) [`5800c26`](https://github.com/devopness/devopness/commit/5800c26746f35759a6cd0b6ccfc8d0d4ada8714c) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Add support for Symlink Variables

## 2.6.0

### Minor Changes

- [#3242](https://github.com/devopness/devopness/pull/3242) [`42b13b2`](https://github.com/devopness/devopness/commit/42b13b24e3e2a82fd62de3b65347e3fd86d56d52) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Adds optional `trigger_comment` support to action-triggered pipeline and daemon operations, exposes `supports_trigger_comment` in pipeline settings, and adds `ubuntu_26_04` to the cloud OS version enum.

## 2.5.0

### Minor Changes

- [#3162](https://github.com/devopness/devopness/pull/3162) [`e620a14`](https://github.com/devopness/devopness/commit/e620a14d7a7be92ca409cbb8af5b8123320d8a30) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Adds `strict_validation_mode` configuration option to allow graceful handling of response validation errors. When disabled, returns opaque field-accessible data instead of raising exceptions on validation failures.

## 2.4.1

### Patch Changes

- [#3097](https://github.com/devopness/devopness/pull/3097) [`6511661`](https://github.com/devopness/devopness/commit/6511661f3649867c1f1b4ece5ac3ad4f98a376df) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Added support for Source Providers with more than one connection type. e.g. Github Application

## 2.4.0

### Minor Changes

- [#3042](https://github.com/devopness/devopness/pull/3042) [`2fadc1a`](https://github.com/devopness/devopness/commit/2fadc1a158e22f8789134a6102c6906486f0eaa3) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Credentials now live at the organization level instead of being tied to individual environments. This means you can create a credential once and reuse it across multiple environments.

  ## ⚠️ Breaking Changes

  ### The `add_environment_credential()` method has been removed

  You can no longer create credentials directly within an environment. Instead, you create them at the organization level and link them to environments.

  ## New Features

  ### Organization-level credential management

  **List all credentials in your organization:**

  ```python
  credentials = devopness.credentials.list_organization_credentials(organization_id)
  ```

  **Create a credential at organization level:**

  ```python
  credential = devopness.credentials.add_organization_credential(
      organization_id,
      {
          "name": "My Cloud Provider",
          "provider_code": "aws",  # or 'azure', 'gcp', 'digitalocean', etc.
          "settings": {
              # Provider-specific configuration
          },
      },
  )
  ```

  ### Environment credential linking

  **Link a credential to an environment:**

  ```python
  devopness.credentials.link_credential_to_environment(environment_id, credential_id, {})
  ```

  **Unlink a credential from an environment:**

  ```python
  devopness.credentials.unlink_credential_from_environment(environment_id, credential_id)
  ```

  ## What Stays the Same?
  - **Listing environment credentials** - `list_environment_credentials()` still works
  - **Getting credential details** - `get_credential()` unchanged
  - **Updating credentials** - `update_credential()` unchanged
  - **Deleting credentials** - `delete_credential()` unchanged
  - **Credential settings and configuration** - All the same credential types and settings are supported

## 2.3.3

### Patch Changes

- [#3018](https://github.com/devopness/devopness/pull/3018) [`80e666a`](https://github.com/devopness/devopness/commit/80e666afeb03afac75a2b745a598475e838e9c40) Thanks [@Diegiwg](https://github.com/Diegiwg)! - This update exposes the **Organization** that the action belongs to. The same applies to **Pipelines**.

## 2.3.2

### Patch Changes

- [#2955](https://github.com/devopness/devopness/pull/2955) [`224ab07`](https://github.com/devopness/devopness/commit/224ab078e72d8b3c1f31f8aa2a8d50962714ae21) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Add support for filtering linked resources by type in `GET /resource-links/{resource_type}/{resource_id}/{link_type}` endpoint.

  > When listing resources linked to a base resource (either parent or child relationships), you can now filter the results to return
  > only linked resources of a specific type using the new `linkedResourceType` query parameter.

## 2.3.1

### Patch Changes

- [#2761](https://github.com/devopness/devopness/pull/2761) [`4843293`](https://github.com/devopness/devopness/commit/4843293e0cadd659cb05a55c49ef9eceba58e874) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Fix the property type **network** in the **SubnetRelation** model

## 2.3.0

### Minor Changes

- [#2749](https://github.com/devopness/devopness/pull/2749) [`894e01d`](https://github.com/devopness/devopness/commit/894e01d7d66c2131e473caa769cca8f8f7da467a) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Migrate team and role management to organization-based architecture

  ## New Features

  ### Organization-level team management
  - `add_organization_team(organization_id, data)` - Create team at organization level
  - `list_organization_teams(organization_id)` - List all teams in an organization
  - `list_organization_team_memberships(organization_id)` - List team memberships in organization
  - `link_team_to_organization(organization_id, team_id, data)` - Link team to organization with role
  - `unlink_team_from_organization(organization_id, team_id)` - Remove team from organization

  ### Enhanced team linking
  - `link_team_to_project(project_id, team_id, data)` - Link team to project with role
  - `unlink_team_from_project(project_id, team_id)` - Remove team from project
  - `list_project_team_memberships(project_id)` - List team memberships in project
  - `list_team_memberships(team_id)` - List all memberships of a specific team

  ### Organization-level role management
  - `add_organization_role(organization_id, data)` - Create custom role at organization level
  - `list_organization_roles(organization_id)` - List all roles in an organization

## 2.2.1

### Patch Changes

- [#2745](https://github.com/devopness/devopness/pull/2745) [`53e6454`](https://github.com/devopness/devopness/commit/53e6454ccd72f1c52f2ed107b207cfaff150b64b) Thanks [@Diegiwg](https://github.com/Diegiwg)!

  - Added a method to list all subnets belonging to an environment:

    ```python
    devopness.subnets.list_environment_subnets(environment_id)
    ```

## 2.2.0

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

  ```python
  from devopness import DevopnessClient

  devopness = DevopnessClient()

  # Old multi-step approach
  pipelines = devopness.pipelines.list_resource_pipelines(
      environment_id, resource_type, resource_id
  )

  deploy_pipeline = next(p for p in pipelines.data if p.type == "deploy")

  devopness.actions.trigger_pipeline_action(deploy_pipeline.id, {"servers": [server_id]})
  ```

  **After:**

  ```python
  from devopness import DevopnessClient

  devopness = DevopnessClient()

  # New simplified approach
  devopness.cron_jobs.deploy_cron_job(cron_job_id, {"servers": [server_id]})

  # Other examples:
  devopness.daemons.deploy_daemon(daemon_id, {"servers": [server_id]})
  devopness.services.deploy_service(service_id, {"servers": [server_id]})
  devopness.ssh_keys.deploy_ssh_key(ssh_key_id, {"servers": [server_id]})
  ```

  ### Impact

  If you were programmatically listing or managing deploy pipelines for these resources, you must migrate to the new deployment methods.

  The deploy pipeline will no longer appear in pipeline listings for these resource types.

### Patch Changes

- [#2710](https://github.com/devopness/devopness/pull/2710) [`9717960`](https://github.com/devopness/devopness/commit/97179603f7a873000fe899b69f557a0692b60ee5) Thanks [@Diegiwg](https://github.com/Diegiwg)!
  - Change `auto_refresh_token` default from `True` to `False` and mark as deprecated
  - Token-based authentication (api_token) is now the primary method and incompatible with auto-refresh
    - Update documentation to guide users to use token-based authentication (Personal Access Tokens and Project API Tokens) instead of deprecated email/password method

## 2.1.11

### Patch Changes

- [#2660](https://github.com/devopness/devopness/pull/2660) [`2ac061b`](https://github.com/devopness/devopness/commit/2ac061ba08629ee8093f68eb5150241779e5aae4) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Fix `CronJobPattern` Enum to include `Custom` option.

## 2.1.10

### Patch Changes

- [#2581](https://github.com/devopness/devopness/pull/2581) [`75c81ab`](https://github.com/devopness/devopness/commit/75c81ab40beedb394c36f0bb74ac1837e5147e45) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Expose the `addOrganizationProject` method to create a project under an organization.

## 2.1.9

### Patch Changes

- [#2578](https://github.com/devopness/devopness/pull/2578) [`75ae202`](https://github.com/devopness/devopness/commit/75ae202fc3224d339c67ea673e2c9228eb4f9506) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Add methods to `delete` **environments**, **projects** and **organizations**.

## 2.1.8

### Patch Changes

- [#2544](https://github.com/devopness/devopness/pull/2544) [`5a31613`](https://github.com/devopness/devopness/commit/5a31613a8711bd5398aefda3d3cadf160c1c39e8) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Fix the `ActionTargetCredentialData::provider_code` type to include `Source Providers` (ProviderCode::Enum)

## 2.1.7

### Patch Changes

- [#2532](https://github.com/devopness/devopness/pull/2532) [`8052719`](https://github.com/devopness/devopness/commit/80527194b5711abaabcf430fb4e5a1b9e5e62dfa) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Fix runtime errors when invoking devopness.hooks.delete_hook and devopness.hooks.get_hook.

## 2.1.6

### Patch Changes

- [#2436](https://github.com/devopness/devopness/pull/2436) [`5c3fa8a`](https://github.com/devopness/devopness/commit/5c3fa8a6848b886b3d6b759e02e0ab93b8d51fbb) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Fix the `URL Slug` type in Create and Update Organizations

## 2.1.5

### Patch Changes

- [#2423](https://github.com/devopness/devopness/pull/2423) [`c25e683`](https://github.com/devopness/devopness/commit/c25e6832ee15519a46a9f9ff9be06cb5e7f5007e) Thanks [@Diegiwg](https://github.com/Diegiwg)!

  **Changes**

  The `Get User` method has been updated to accept only the `URL Slug` of a `User` or `Organization`, returning the entity’s public information: **ID, URL Slug, and Type**.

## 2.1.4

### Patch Changes

- [#2363](https://github.com/devopness/devopness/pull/2363) [`4701800`](https://github.com/devopness/devopness/commit/470180034a1a478c252448a4fa82dafda3e676a4) Thanks [@Diegiwg](https://github.com/Diegiwg)!

  ### Added

  Added support for a new parameter `owner` in the `getProjects` method.
  This parameter allows filtering projects by **owner ID** or **URL slug** (user or organization).

  If the parameter is omitted, the method retains its previous behavior — returning **all projects accessible** by the authenticated user.

  ### Removed

  Removed the `listOrganizationProjects` method, as its functionality is now covered by the `getProjects` method with the new `owner` filter.

## 2.1.3

### Patch Changes

- [#2352](https://github.com/devopness/devopness/pull/2352) [`20ad24e`](https://github.com/devopness/devopness/commit/20ad24e08e764379379b69b990dec011942db840) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Fix **OrganizationRelation.owner** and **UserRelation.url_slug** types

## 2.1.2

### Patch Changes

- [#2335](https://github.com/devopness/devopness/pull/2335) [`91b8819`](https://github.com/devopness/devopness/commit/91b8819575d07fdd300e721ab6925eaa8e0cf51d) Thanks [@Diegiwg](https://github.com/Diegiwg)!
  - Add the **public_accept_url** field in team invitations
  - Remove the **token** field from team invitations

## 2.1.1

### Patch Changes

- [#2326](https://github.com/devopness/devopness/pull/2326) [`a1d925e`](https://github.com/devopness/devopness/commit/a1d925e6c5d7749038b6fa65632cf1bd9da4d3e3) Thanks [@Diegiwg](https://github.com/Diegiwg)!
  - Removed methods for listing **activities** and **environments** of an **organization**
  - Added `owner` and `owner_type` properties when listing or fetching project details, indicating the project owner (can be a user or an organization)

## 2.1.0

### Minor Changes

- [#2311](https://github.com/devopness/devopness/pull/2311) [`ca9eed3`](https://github.com/devopness/devopness/commit/ca9eed3ae6adfbfb38506cf7119efaf5bea17d8b) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Added a method to list all memberships (links) of a given team, showing which environments the team has access to and the corresponding roles.

  ### Example Usage

  ```python
  from devopness import DevopnessClient

  devopness = DevopnessClient()

  team_id = 123
  response = devopness.teams.list_team_memberships(team_id)

  for membership in response.data:
      print(
          f"Access to environment {membership.environment.name} with role {membership.role.name}"
      )
  ```

## 2.0.1

### Patch Changes

- [#2282](https://github.com/devopness/devopness/pull/2282) [`9932dc9`](https://github.com/devopness/devopness/commit/9932dc991ed985e2148ac2ffffdf2bcaf0aeb603) Thanks [@Diegiwg](https://github.com/Diegiwg)!

  ## Changes
  - Added a dedicated method to create projects under an organization: `devopnessClient.projects.addOrganizationProject`
  - Removed the `organization_id` parameter from `devopnessClient.projects.addProject`, as organization-specific project creation is now handled by the new method.

## 2.0.0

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

## 1.3.7

### Patch Changes

- [#2243](https://github.com/devopness/devopness/pull/2243) [`2f12356`](https://github.com/devopness/devopness/commit/2f12356b41ac52cc9478f6f05f5117862bfd5bfd) Thanks [@Diegiwg](https://github.com/Diegiwg)!

  ## Added
  - New method in the `static` service to **list available subscription plans** in Devopness.

  ## Deprecated
  - User management methods (`create`, `update`, `etc`) and authentication methods (`login`, `logout`, `refresh-token`, `etc`) are now **deprecated**.
    - They always return **403 Forbidden**.
    - Their signatures have been simplified to **accept no arguments**.

## 1.3.6

### Patch Changes

- [#2104](https://github.com/devopness/devopness/pull/2104) [`b898cc5`](https://github.com/devopness/devopness/commit/b898cc54fb41026f0d7ee1265399b9b5f1c6cb3e) Thanks [@Diegiwg](https://github.com/Diegiwg)! - **Fixed** typo's in Project API Token documentation.

## 1.3.5

### Patch Changes

- [#2098](https://github.com/devopness/devopness/pull/2098) [`42d50a5`](https://github.com/devopness/devopness/commit/42d50a5feb2e534a14c21deecdbdbf2044f23082) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Refactored `add` and `rotate` methods to accept `expires_at: datetime` instead of `expires_in`.

  This change allows creating tokens with custom expiration dates, limited to **up to one year in the future**.

## 1.3.4

### Patch Changes

- [#2092](https://github.com/devopness/devopness/pull/2092) [`288caf9`](https://github.com/devopness/devopness/commit/288caf90776c2aef3a7eb67ee627956deab5a99d) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Introduced support for authentication via **API Tokens** in `DevopnessClient` configuration.

  Now you can provide an `api_token` when creating the client, and also get/set it dynamically at runtime, enabling flexible token management (e.g., switching between a **Personal Access Token** and a **Project API Token**).

  **Example:**

  ```python
  from devopness import DevopnessClient

  devopness = DevopnessClient(
      {
          "api_token": "devopness_proj_<rest_of_the_token>",
          "auto_refresh_token": False,
      }
  )

  # Example: use Project API Token to list environments
  project_id = 123
  list_environments = devopness.environments.list_project_environments(project_id)

  # Switch to a Personal Access Token at runtime
  devopness.api_token = "devopness_pat_<rest_of_personal_access_token>"

  # Perform an action as the user
  me = devopness.users.get_user_me()
  ```

## 1.3.3

### Patch Changes

- [#2059](https://github.com/devopness/devopness/pull/2059) [`51bb85e`](https://github.com/devopness/devopness/commit/51bb85e4cf370a3c0000709d9628e6854d4877d3) Thanks [@Diegiwg](https://github.com/Diegiwg)! - **New**
  - Added support for Hetzner as a Cloud Provider

## 1.3.2

### Patch Changes

- [#1968](https://github.com/devopness/devopness/pull/1968) [`4ba5822`](https://github.com/devopness/devopness/commit/4ba582241185786eae2525fe3571240a72911deb) Thanks [@Diegiwg](https://github.com/Diegiwg)! - **Changes**

  Fix incorrect use of `optional` on required fields in generated SDK models, ensuring alignment with OpenAPI spec

## 1.3.1

### Patch Changes

- [#1966](https://github.com/devopness/devopness/pull/1966) [`edf00bf`](https://github.com/devopness/devopness/commit/edf00bfc4ad3f3a3c8f5ecefc733262dc57cc90c) Thanks [@Diegiwg](https://github.com/Diegiwg)! - **Changes**

  Fix action and action target field types

## 1.3.0

### Minor Changes

- [#1958](https://github.com/devopness/devopness/pull/1958) [`bf71ebe`](https://github.com/devopness/devopness/commit/bf71ebe6185b6319a0b8467cec05dda4945b350f) Thanks [@Diegiwg](https://github.com/Diegiwg)! - **Changes**

  Removed redundant `ActionData` union type in favor of direct `ActionDeploymentData` usage. No runtime behavior was changed.

## 1.2.2

### Patch Changes

- [#1942](https://github.com/devopness/devopness/pull/1942) [`4a57b88`](https://github.com/devopness/devopness/commit/4a57b88cd497c02f8f202bc130a834257d04f789) Thanks [@Diegiwg](https://github.com/Diegiwg)! - **Changes**
  - Added support for a target query parameter to filter variables by target in the listing endpoint
  - Added a query parameter to allow exclusion of Devopness-generated virtual variables from the listing
  - Fixed the documentation for the variable.created_by_user field to indicate it is nullable, which applies to virtual variables

## 1.2.1

### Patch Changes

- [#1877](https://github.com/devopness/devopness/pull/1877) [`46fa571`](https://github.com/devopness/devopness/commit/46fa571a0434bb8a3fd648195149f918ad2bd7e4) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Corrected validation rules for the `user name` field

## 1.2.0

### Minor Changes

- [#1868](https://github.com/devopness/devopness/pull/1868) [`6756d31`](https://github.com/devopness/devopness/commit/6756d3157aeabc72fdefca773a63c4d186906ea8) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Set a custom `User-Agent` header for all outgoing HTTP requests made by the SDK.

  This helps improve observability and debugging by allowing the Devopness Team to identify SDK usage and runtime environment metadata.

  The `User-Agent` format looks like:

  ```
  devopness-sdk-python/1.0.0 +https://github.com/devopness/devopness (python/3.13.0 Linux)
  ```

## 1.1.6

### Patch Changes

- [#1821](https://github.com/devopness/devopness/pull/1821) [`274e260`](https://github.com/devopness/devopness/commit/274e26006d53eba37b37753af0fa9e3386f2a639) Thanks [@Diegiwg](https://github.com/Diegiwg)! - chore: bump patch versions to test release system

## 1.1.5

### Patch Changes

- [#1788](https://github.com/devopness/devopness/pull/1788) [`5337e87`](https://github.com/devopness/devopness/commit/5337e87e0985ef98925f2b556bd0ed119cbd384b) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Improved how enum values (like hook types) appear when used in strings.
  For example, when building URLs or printing values, you'll now see `"incoming"` instead of something like `"HookTypeParam.INCOMING"`.

  This makes the SDK easier to use and outputs cleaner, more expected values in logs, strings, and requests.

## 1.1.4

### Patch Changes

- [#1786](https://github.com/devopness/devopness/pull/1786) [`0c52385`](https://github.com/devopness/devopness/commit/0c52385346df92b1c6cffc9452f5944057bb96e4) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Updated SDK methods that accept `hook_type` to use the `HookTypeParam` enum instead of plain strings.
  This change clearly defines the allowed values for this field, reducing the likelihood of user errors.

## 1.1.3

### Patch Changes

- [#1766](https://github.com/devopness/devopness/pull/1766) [`5145e20`](https://github.com/devopness/devopness/commit/5145e20fff6150087b081eb65118187c2cb19852) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Add validation for base_url in DevopnessClientConfig to ensure it starts with http:// or https://, raising a clear error if invalid.

## 1.1.2

### Patch Changes

- [#1751](https://github.com/devopness/devopness/pull/1751) [`830e13c`](https://github.com/devopness/devopness/commit/830e13cca7f4d4f4f93f8973551639aeb62e772c) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Make **url_slug** field optional to ensure compatibility with Prod and Dev API versions.

## 1.1.1

### Patch Changes

- [#1746](https://github.com/devopness/devopness/pull/1746) [`a7cbf6e`](https://github.com/devopness/devopness/commit/a7cbf6ef49ec80adf9dbe792ff5b21cb5afe917b) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Corrected the async client \_save_access_token method to use aread() instead of read() for reading response content, preventing runtime errors with async streams.

## 1.1.0

### Minor Changes

- [#1728](https://github.com/devopness/devopness/pull/1728) [`4b99969`](https://github.com/devopness/devopness/commit/4b999691964e897b3046d641db4a3ed86b656711) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Added the `architecture` field to the `CloudInstanceRelation` model, allowing access to the instance architecture (e.g., x86_64, arm64).

## 1.0.0

### Major Changes

- [#1708](https://github.com/devopness/devopness/pull/1708) [`17f7aa4`](https://github.com/devopness/devopness/commit/17f7aa482324d02e1cf49e05e983aefc47f9cfef) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Initial stable release of the Devopness SDK for Python (v1.0.0)

  This is the first official release published to PyPI.
  Previous versions (0.0.x) were only available on TestPyPI
  for internal testing and early integration.

  Now available at: https://pypi.org/project/devopness/

  The SDK allows developers to interact programmatically with the
  Devopness API, providing features such as infrastructure provisioning,
  server and application management, and credential handling.

  Breaking changes are expected to follow semantic versioning from this point onward.

## 0.0.79

### Patch Changes

- [#1694](https://github.com/devopness/devopness/pull/1694) [`a3f987f`](https://github.com/devopness/devopness/commit/a3f987f7f347d0113d60b63b0e0bde222f9e24ca) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Test changeset to confirm the Release - Packages workflow is triggered correctly for the Python SDK after project structure update.

## 0.0.78

### Patch Changes

- [#1688](https://github.com/devopness/devopness/pull/1688) [`812569c`](https://github.com/devopness/devopness/commit/812569cec88c9f19d46c82e18b6c624a6aa81b61) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Exposed new services through `DevopnessClient`, including: hooks, network_rules, organizations, resource_events, roles, social_accounts, ssl_certificates, static, and teams.

  Additionally, enhanced ActionService, EnvironmentService, and ProjectService to support broader use cases involving users, organizations, environments, and pipelines.

## 0.0.77

### Patch Changes

- [#1684](https://github.com/devopness/devopness/pull/1684) [`4280850`](https://github.com/devopness/devopness/commit/4280850374069b0c4f799efcac493a18bf6bdacd) Thanks [@Diegiwg](https://github.com/Diegiwg)! - Added the sdk [dev version] into changesets
