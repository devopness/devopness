---
"@devopness/sdk-js": patch
---

Isolate authentication state per DevopnessApiClient so one client's tokens cannot serve another client's requests while preserving legacy static API compatibility.
