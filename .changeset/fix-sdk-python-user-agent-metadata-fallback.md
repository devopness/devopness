---
"@devopness/sdk-python": patch
---

The Python SDK now imports and constructs its client configuration even when installed package metadata is unavailable, using an `unknown` user-agent version fallback instead of raising.
