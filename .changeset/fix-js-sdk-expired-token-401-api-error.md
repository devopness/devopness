---
"@devopness/sdk-js": patch
---

Reject expired-token 401 responses with `ApiError` instead of resolving the request promise with the failed response. The `onTokenExpired` callback still fires first, so token-refresh hooks keep working.
