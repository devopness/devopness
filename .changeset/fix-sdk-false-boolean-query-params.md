---
'@devopness/sdk-js': patch
'@devopness/sdk-python': patch
---

Fix query string serialization to preserve explicitly supplied `false` boolean values (e.g. `include_virtual_variables=false`), which were previously omitted from API requests.
