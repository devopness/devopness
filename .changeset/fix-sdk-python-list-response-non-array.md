---
"@devopness/sdk-python": patch
---

Fix the Python SDK to handle non-array JSON response bodies for `list[Model]` deserialization gracefully. Previously, when a `list[Model]` endpoint returned a 2xx body that was not a JSON array (e.g. `null`, a number, an object, or a string), the response parser raised an uncaught `TypeError: 'X' object is not iterable` with no endpoint, model, or payload context — in both strict and non-strict validation modes. The failure now routes into the existing deserialization error path: a warning names the expected item model and the received JSON type, and the raw response body is returned, consistent with the handling of malformed primitive bodies.
