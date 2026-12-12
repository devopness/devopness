---
"@devopness/sdk-python": patch
---

Support `with` on `DevopnessClient` and `async with` on `DevopnessClientAsync` so the underlying HTTP client is closed automatically when exiting the context block, including when an exception is raised.
