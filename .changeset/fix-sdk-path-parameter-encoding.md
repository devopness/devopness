---
"@devopness/sdk-python": patch
---

Fix URL path parameter encoding in the Python SDK: caller-supplied path parameter values are now percent-encoded (including `.`, `..`, `/`, `?`, and `#`), so reserved characters can no longer alter path segments, query strings, fragments, or endpoint routing.
