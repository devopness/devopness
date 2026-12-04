---
"@devopness/sdk-python": patch
---

Fix the Python SDK to handle malformed primitive (`int`/`float`) and invalid UTF-8 response bodies gracefully, instead of raising a bare `ValueError`.
