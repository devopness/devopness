---
"@devopness/sdk-python": patch
---

The README examples create the client in a `with` or `async with` block, so a copied example always closes the client, even when a request raises an error. For example:

```python
with DevopnessClient(config) as devopness:
    current_user = devopness.users.get_user_me()
```
