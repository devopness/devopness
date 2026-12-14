---
"@devopness/sdk-python": patch
---

Update the README examples to use `with` on `DevopnessClient` and `async with` on `DevopnessClientAsync` so the client is closed automatically when the block ends. Readers copying the examples no longer need a `try`/`finally` block with `close()` or `aclose()`. Existing code that closes the client manually continues to work, so no migration action is required.

```py
with DevopnessClient(config) as devopness:
    current_user = devopness.users.get_user_me()
```
