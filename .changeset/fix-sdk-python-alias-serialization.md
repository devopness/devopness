---
'@devopness/sdk-python': patch
---

Fix SDK model serialization to use API contract field names (aliases), so generated fields like `var_field` are emitted as `field` in `to_dict()`, `to_json()` and request payloads.
