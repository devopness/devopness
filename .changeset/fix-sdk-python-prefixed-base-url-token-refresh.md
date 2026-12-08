---
"@devopness/sdk-python": patch
---

Fix the Python SDK to recognize token-change endpoints (`/users/login`, `/users/refresh-token`) when the configured `base_url` contains a path prefix. Previously, with a prefixed `base_url` (e.g. `https://example.com/api/v1`) and `auto_refresh_token` enabled, the client could recurse through its own request hook until a `RecursionError` on the first request, and the fresh access token returned by a successful login response was silently discarded.
